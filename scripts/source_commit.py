"""Anonymous Git reachability check for leaderboard source provenance."""
import os
import re
import subprocess
from functools import lru_cache
from tempfile import TemporaryDirectory
from urllib.parse import urlsplit

from validate_submission import ValidationError, require


@lru_cache(maxsize=128)
def verify_public_commit(url, sha, ref, hosts):
    parts = urlsplit(url)
    require(parts.scheme == "https" and parts.netloc in hosts and
            not parts.query and not parts.fragment and
            re.fullmatch(r"(?:/[A-Za-z0-9_.-]+){2,}/?", parts.path) and
            all(piece not in (".", "..") for piece in parts.path.split("/")),
            "repo_url must be an HTTPS Git repository on a trusted public Git host")
    require(re.fullmatch(r"[0-9a-f]{40}|[0-9a-f]{64}", sha), "invalid source commit SHA")
    require(ref == "HEAD" or ref.startswith(("refs/heads/", "refs/tags/")),
            "source_ref must name a public branch or tag")
    # No user credentials, gitconfig rewrites, inherited tokens, or remote helpers.
    with TemporaryDirectory() as tmp:
        env = {key: os.environ[key] for key in ("PATH", "HTTPS_PROXY", "https_proxy", "NO_PROXY", "no_proxy",
                                                "SSL_CERT_FILE", "SSL_CERT_DIR") if key in os.environ}
        env.update(HOME=tmp, XDG_CONFIG_HOME=tmp, GIT_CONFIG_NOSYSTEM="1", GIT_ALLOW_PROTOCOL="https",
                   GIT_TERMINAL_PROMPT="0", LC_ALL="C")

        def git(*args, check=True):
            try:
                result = subprocess.run(["git", "-c", "credential.helper=", "-c", "http.followRedirects=false",
                                         "-c", "gc.auto=0", *args], cwd=tmp, env=env, capture_output=True,
                                        timeout=90, check=check)
            except (OSError, subprocess.SubprocessError) as exc:
                raise ValidationError(f"could not verify public Git source {url} at {ref}") from exc
            return result

        if ref != "HEAD":
            git("check-ref-format", ref)
        git("init", "--bare", "--template=", "--object-format=" + ("sha1" if len(sha) == 40 else "sha256"))
        git("fetch", "--no-tags", "--filter=tree:0", "--depth=1", url, ref)
        tip = git("rev-parse", "FETCH_HEAD^{commit}").stdout.decode().strip()
        if sha != tip:
            git("fetch", "--no-tags", "--filter=tree:0", "--unshallow", url, ref)
            require(git("cat-file", "-t", sha, check=False).stdout.strip() == b"commit" and
                    git("merge-base", "--is-ancestor", sha, "FETCH_HEAD^{commit}", check=False).returncode == 0,
                    f"commit_sha is not reachable from public source_ref {ref}")
