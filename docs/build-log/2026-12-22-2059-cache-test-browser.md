# Checks keep the test browser between runs

Installing Chromium for the pull request checks took 22 to 123 seconds, mostly on system files the runner already has. The checks now keep the browser between runs and skip those files.

Also tried: running only the color rules in the dark half of the accessibility scan. It took the same time (45 seconds both ways on one computer), so it was left alone.

Compare the "playwright install" step before and after.
