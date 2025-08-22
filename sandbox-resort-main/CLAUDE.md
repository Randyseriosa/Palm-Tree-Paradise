# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Drupal 10.5 sandbox project using DDEV for local development. It's intended for experimentation and feature demonstration, not as a scaffold for production sites.

### Documentation Structure
- **README.md**: Quick start guide and project overview
- **doc/Onboarding.md**: Entry point for new developers
- **doc/Onboarding-Mac.md**: macOS-specific setup instructions
- **doc/Onboarding-Windows.md**: Windows-specific setup instructions

## DDEV Configuration

- **Project name**: sandbox-resort
- **Type**: drupal10
- **PHP version**: 8.3
- **Database**: MariaDB 10.11
- **Web server**: nginx-fpm
- **Composer version**: 2
- **Xdebug**: Disabled by default (use `ddev xdebug` to enable)

## Common Development Commands

### DDEV Environment
```bash
# Start environment
ddev start

# Enter DDEV SSH
ddev ssh

# Stop environment
ddev stop

# View status
ddev status

# Enable/disable Xdebug for debugging
ddev xdebug
ddev xdebug off
```

### Drupal/Drush Commands
```bash
# Can be run with 'ddev drush' prefix or inside DDEV SSH

# Essential commands (see doc/Onboarding.md for detailed explanations)
drush cr          # Clear all caches
drush cex         # Export configuration changes
drush cim         # Import configuration
drush cst         # Check configuration status
drush uli         # Generate one-time login link
drush updb        # Run database updates

# Initial setup
zcat db/initial_db.sql.gz | drush sqlc  # Load initial database
```

### Testing and Linting
```bash
# Install dependencies
composer install

# Update dependencies
composer update

# Validate composer.json
composer validate

# Check for security updates
composer audit
```

## Architecture Overview

### Directory Structure
- **doc/**: Project documentation (onboarding guides)
- **web/**: Drupal web root (document root for web server)
- **config/sync/**: Version-controlled configuration exports (170+ YAML files)
- **vendor/**: Composer-managed dependencies
- **db/**: Database dumps for initial setup
- **drush/**: Drush configuration files
- **.ddev/**: DDEV configuration (example.config.yaml provided)

### Configuration Management
All site configuration is managed through Drupal's Configuration Management system:
- Configurations are stored as YAML files in `config/sync/`
- Changes made in the UI should be exported with `drush cex`
- Configuration can be deployed with `drush cim`
- Always verify configuration sync status with `drush cst` before committing

### Key Settings Files
- **web/sites/default/settings.php**: Main Drupal settings
- **web/sites/default/settings.ddev.php**: DDEV database connection (auto-generated)
- **web/sites/default/settings.local.php**: Local overrides (if exists, gitignored)

### Development Workflow
1. Copy DDEV config before starting: `cp .ddev/example.config.yaml .ddev/config.yaml`
2. All development happens inside DDEV environment (`ddev ssh`)
3. Configuration changes are tracked in git
4. Database content is not tracked (use initial_db.sql.gz for fresh installs)
5. DDEV configuration can be customized locally (.ddev/config.yaml is gitignored)

## Important Notes
- This is a standard Drupal installation with no custom modules or themes
- Uses Olivero theme for frontend and Claro for admin
- MariaDB 10.11 database with standard DDEV credentials
- File uploads and generated files go to web/sites/default/files/ (gitignored)
- Comprehensive onboarding documentation available in doc/ directory
- Project uses Drupal 10.5 with PHP 8.3