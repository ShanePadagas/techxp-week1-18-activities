# Week 18 — Fresh-Clone Rehearsal, Portability & Deployment

**Student:** Padagas  
**GitHub Username:** shanepadagas  
**Repository:** https://github.com/shanepadagas/techxp-week1-18-activities

**Working / Test Directory:** `C:\WST sem1\week18`

---

## Project Overview

This week focuses on checking if the project can be cloned, configured, tested, and deployed on another environment.

## Task 1 — Fresh-Clone Rehearsal

1. Create a fresh clone of the repository.
2. Open the cloned project in VS Code.
3. Check if all required files are included.
4. Identify missing files or dependencies.
5. Fix any issues found during the fresh-clone test.
6. Test the project again using a second clone.

**Fresh-test directory:** `C:\WST sem1\week18\fresh-test`

## Task 2 — Portability & Configuration

1. Create a `config.example.php` file.
2. Keep your actual `config.php` private.
3. Use `__DIR__` for reliable file paths.
4. Set the correct `BASE_URL`.
5. Use lowercase filenames consistently.
6. Create a `schema.sql` file for the database structure.
7. Use `DEBUG_MODE` to control error display.
8. Use `git grep` to check for hardcoded paths, passwords, and sensitive information.

## Task 3 — Deployment

### Track A — Local XAMPP

1. Run Apache and MySQL using XAMPP.
2. Place the project in the correct `htdocs` directory.
3. Import the database using phpMyAdmin.
4. Test all pages and functions.
5. Check the browser console and PHP errors.

### Track B — Live HTTPS Deployment

1. Prepare the project for online deployment.
2. Configure the database connection.
3. Set the correct production `BASE_URL`.
4. Make sure HTTPS is working.
5. Test the website on desktop and mobile.
6. Check that `display_errors` is disabled in production.
7. Save error logs for troubleshooting.

## Documentation

Create a `DEPLOY.md` file containing:

- Local setup instructions
- Database setup instructions
- Configuration instructions
- Deployment steps
- Testing results
- Troubleshooting notes

## Testing Checklist

- [ ] Fresh clone completed
- [ ] Required files checked
- [ ] Missing files fixed
- [ ] Second clone tested
- [ ] Configuration file prepared
- [ ] Database schema exported
- [ ] Local XAMPP tested
- [ ] Live HTTPS deployment tested
- [ ] Desktop and mobile tested
- [ ] Error display checked
- [ ] DEPLOY.md completed

## Comparison Table

| Feature | Local XAMPP | Live Deployment |
|---|---|---|
| Environment | Local computer | Online server |
| Database | Local MySQL | Production database |
| URL | localhost | Live website URL |
| Security | Local testing | HTTPS |
| Error display | Development mode | Disabled in production |

## Key Takeaways

A project should work even when cloned to another computer. Proper configuration, database setup, testing, and deployment documentation help make a project portable and reliable.