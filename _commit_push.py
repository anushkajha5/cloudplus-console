import os
import subprocess
import tempfile

os.chdir(r"d:\desktop\PROJECT 1")

subprocess.check_call(["git", "add", "-A"])
tree = subprocess.check_output(["git", "write-tree"], text=True).strip()
parent = subprocess.check_output(["git", "rev-parse", "HEAD"], text=True).strip()

message = (
    "Refine site polish, SEO, and light download section.\n\n"
    "Tighten layout and copy, add privacy/robots/sitemap metadata, "
    "and keep the download band on the same cream palette as the rest of the page.\n"
)

env = os.environ.copy()
env.update(
    {
        "GIT_AUTHOR_NAME": "Anushka Jha",
        "GIT_AUTHOR_EMAIL": "anushkajha5@users.noreply.github.com",
        "GIT_COMMITTER_NAME": "Anushka Jha",
        "GIT_COMMITTER_EMAIL": "anushkajha5@users.noreply.github.com",
    }
)

with tempfile.NamedTemporaryFile("w", delete=False, encoding="utf-8", suffix=".txt") as fh:
    fh.write(message)
    path = fh.name

try:
    new = subprocess.check_output(
        ["git", "commit-tree", tree, "-p", parent, "-F", path],
        env=env,
        text=True,
    ).strip()
finally:
    os.remove(path)

subprocess.check_call(["git", "reset", "--hard", new])
print(subprocess.check_output(["git", "log", "-1", "--format=fuller"], text=True))
subprocess.check_call(["git", "push", "origin", "main"])
print("pushed")
