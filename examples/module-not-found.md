# My Python script says ModuleNotFoundError: No module named 'requests' but I already ran pip install requests. What do I do?

## Without ailipin (553 tokens)

This almost always means `pip` installed `requests` into a different Python than the one running your script.

**Quick fix:** install it using the same Python you run the script with:

```bash
python -m pip install requests
python your_script.py
```

If you normally run the script with `python3` (or `py` on Windows), use that in both commands instead.

**If it still fails,** check which Python is actually in use. Add this to the top of your script, above `import requests`:

```python
import sys
print(sys.executable)
```

Then install using the exact path it prints:

```bash
/path/it/printed -m pip install requests
```

**Common causes**
- **Your editor uses a different interpreter.** In VS Code, open the Command Palette, choose "Python: Select Interpreter", and pick the one where you installed `requests`. In PyCharm, check Settings → Project → Python Interpreter.
- **A virtual environment is involved.** You may have installed the package outside the venv but run the script inside it, or the reverse. Activate the venv first, then install and run.
- **You run the script with `sudo`.** That can use a different Python or ignore your user-installed packages.

**If you get an `externally-managed-environment` error** (common on recent Linux distros and Homebrew Python), use a virtual environment:

```bash
python3 -m venv .venv
source .venv/bin/activate    # Windows: .venv\Scripts\activate
python -m pip install requests
python your_script.py
```

If none of that works, send me the output of these, along with how you run the script (terminal, VS Code, etc.):

```bash
python --version
python -m pip --version
pip --version
```

If the last two show different paths, that confirms the mismatch.

## With ailipin (254 tokens)

Cause: `pip` most likely installed `requests` into a different Python than the one running your script.

1. Install it with the same Python that runs the script:
   ```
   python -m pip install requests
   ```
2. Run the script with that same `python`:
   ```
   python your_script.py
   ```

Use `python3` (Mac/Linux) or `py` (Windows) in both commands if that's what you normally type.

If you run it from an editor like VS Code, pick the same Python there: `Ctrl+Shift+P` (`Cmd+Shift+P` on Mac) → "Python: Select Interpreter".

If step 1 says `externally-managed-environment`, you need a virtual environment. Don't force it.

Run step 1 now, and paste the output if the error stays.
