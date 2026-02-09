# Quick Start Guide - Fixing Lombok Issues

## If you see the error: `java.lang.ExceptionInInitializerError com.sun.tools.javac.code.TypeTag`

This is a Lombok compatibility issue with Java 17. Follow these steps:

## Quick Fix (Choose your platform)

### Option 1: Automated Script

**Linux/Mac:**
```bash
chmod +x quick-fix.sh
./quick-fix.sh
```

**Windows:**
```cmd
quick-fix.bat
```

### Option 2: Manual Steps

1. **Delete Lombok cache:**

**Linux/Mac:**
```bash
rm -rf ~/.m2/repository/org/projectlombok/lombok
```

**Windows (PowerShell):**
```powershell
Remove-Item -Recurse -Force $env:USERPROFILE\.m2\repository\org\projectlombok\lombok
```

**Windows (CMD):**
```cmd
rmdir /s /q %USERPROFILE%\.m2\repository\org\projectlombok\lombok
```

2. **Clean and rebuild:**
```bash
mvn clean install -U
```

3. **If using IntelliJ IDEA:**
   - Right-click on `pom.xml`
   - Click "Maven" → "Reload project"
   - File → Invalidate Caches / Restart
   - Restart IDE

4. **Run the application:**
```bash
mvn spring-boot:run
```

## Verification

After running the fix, verify everything works:

```bash
# Should compile without errors
mvn clean compile

# Should package successfully
mvn package

# Run the application
mvn spring-boot:run
```

If successful, you should see:
```
Started RealEstatePlatformApplication in X.XXX seconds
```

Then open: **http://localhost:8080**

## Still Having Issues?

Check `TROUBLESHOOTING.md` for detailed solutions to all common problems.

### Key Points:

✅ The project now uses **Lombok 1.18.30** (compatible with Java 17)
✅ Maven Compiler Plugin configured for **Java 17**
✅ All dependencies updated

### Important Files Updated:
- `pom.xml` - Updated Lombok version and compiler configuration
- `TROUBLESHOOTING.md` - Comprehensive troubleshooting guide
- `quick-fix.sh` / `quick-fix.bat` - Automated fix scripts

## Need Help?

1. Check your Java version: `java -version` (should be 17)
2. Check Maven version: `mvn -version` (should be 3.6+)
3. Review logs in console for specific errors
4. See TROUBLESHOOTING.md for detailed solutions
