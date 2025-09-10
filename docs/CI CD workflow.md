# Professional CI/CD Workflow with GitHub Actions and GitHub CLI

This guide covers setting up a professional DevOps workflow using GitHub CLI for pull requests and GitHub Actions for automated CI/CD pipelines.

## Table of Contents
1. [Pull Request Workflow with GitHub CLI](#pull-request-workflow)
2. [GitHub Actions Workflows](#github-actions-workflows)
3. [Professional DevOps Best Practices](#devops-best-practices)


## Pull Request Workflow with GitHub CLI

### Creating Feature Branches and Pull Requests

```bash
# Create and switch to feature branch
git checkout -b feature/user-authentication

# Make your changes and commit
git add .
git commit -m "feat: implement user authentication system"

# Push branch and create PR in one command
gh pr create --title "Add user authentication system" --body "
## Summary
- Implement JWT-based authentication
- Add login/logout endpoints
- Add password hashing with bcrypt

## Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Manual testing completed

## Checklist
- [x] Code follows project style guidelines
- [x] Self-review completed
- [x] Documentation updated
"

# Alternative: Create draft PR
gh pr create --draft --title "WIP: Add user authentication system"
```

### Managing Pull Requests

```bash
# List PRs
gh pr list
gh pr list --state open --author @me

# View PR details
gh pr view 123
gh pr view 123 --web

# Check PR status and checks
gh pr checks 123

# Merge PR (after approval)
gh pr merge 123 --merge  # or --squash or --rebase

# Close PR without merging
gh pr close 123
```

### Code Review Workflow

```bash
# Request reviewers
gh pr edit 123 --add-reviewer username1,username2

# Add labels
gh pr edit 123 --add-label "enhancement,needs-review"

# Comment on PR
gh pr comment 123 --body "LGTM! Great work on the error handling."

# Approve PR
gh pr review 123 --approve --body "Approved! All checks pass."

# Request changes
gh pr review 123 --request-changes --body "Please add unit tests for the new functions."
```

## GitHub Actions Workflows

GitHub Actions workflows are defined in YAML files stored in `.github/workflows/` directory. These files specify events, jobs, and steps for automated CI/CD processes.

### Basic CI Workflow

Create `.github/workflows/ci.yml`:

```yaml
name: CI Pipeline

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main, develop ]

jobs:
  test:
    runs-on: ubuntu-latest
    
    strategy:
      matrix:
        node-version: [16, 18, 20]
    
    steps:
    - name: Checkout code
      uses: actions/checkout@v4
    
    - name: Setup Node.js ${{ matrix.node-version }}
      uses: actions/setup-node@v4
      with:
        node-version: ${{ matrix.node-version }}
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Run linting
      run: npm run lint
    
    - name: Run type checking
      run: npm run type-check
    
    - name: Run tests
      run: npm run test:coverage
    
    - name: Upload coverage reports
      uses: codecov/codecov-action@v3
      with:
        token: ${{ secrets.CODECOV_TOKEN }}
```

### Advanced CI/CD Pipeline

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]
  release:
    types: [ published ]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v4
    
    - name: Setup Node.js
      uses: actions/setup-node@v4
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install and test
      run: |
        npm ci
        npm run test
        npm run build

  security-scan:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v4
    
    - name: Run security audit
      run: npm audit --audit-level=high
    
    - name: Run dependency check
      uses: snyk/actions/node@master
      env:
        SNYK_TOKEN: ${{ secrets.SNYK_TOKEN }}

  build-and-deploy:
    needs: [test, security-scan]
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
    - uses: actions/checkout@v4
    
    - name: Setup Node.js
      uses: actions/setup-node@v4
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Build application
      run: npm run build
      env:
        NODE_ENV: production
    
    - name: Deploy to staging
      run: |
        echo "Deploying to staging environment"
        # Add your deployment commands here
    
    - name: Run smoke tests
      run: npm run test:smoke
    
    - name: Deploy to production
      if: success()
      run: |
        echo "Deploying to production environment"
        # Add your production deployment commands here
    
    - name: Notify team
      if: always()
      uses: 8398a7/action-slack@v3
      with:
        status: ${{ job.status }}
        webhook_url: ${{ secrets.SLACK_WEBHOOK }}
```

### Docker Build and Push Workflow

Create `.github/workflows/docker.yml`:

```yaml
name: Build and Push Docker Image

on:
  push:
    branches: [ main ]
    tags: [ 'v*' ]
  pull_request:
    branches: [ main ]

env:
  REGISTRY: ghcr.io
  IMAGE_NAME: ${{ github.repository }}

jobs:
  build-and-push:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      packages: write
    
    steps:
    - name: Checkout code
      uses: actions/checkout@v4
    
    - name: Log in to Container Registry
      uses: docker/login-action@v3
      with:
        registry: ${{ env.REGISTRY }}
        username: ${{ github.actor }}
        password: ${{ secrets.GITHUB_TOKEN }}
    
    - name: Extract metadata
      id: meta
      uses: docker/metadata-action@v5
      with:
        images: ${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}
        tags: |
          type=ref,event=branch
          type=ref,event=pr
          type=semver,pattern={{version}}
          type=semver,pattern={{major}}.{{minor}}
    
    - name: Build and push Docker image
      uses: docker/build-push-action@v5
      with:
        context: .
        push: ${{ github.event_name != 'pull_request' }}
        tags: ${{ steps.meta.outputs.tags }}
        labels: ${{ steps.meta.outputs.labels }}
```

### Environment-Specific Deployment

Create `.github/workflows/environments.yml`:

```yaml
name: Environment Deployments

on:
  push:
    branches: [ main, develop ]

jobs:
  deploy-staging:
    if: github.ref == 'refs/heads/develop'
    runs-on: ubuntu-latest
    environment: staging
    
    steps:
    - uses: actions/checkout@v4
    
    - name: Deploy to Staging
      run: |
        echo "Deploying to staging environment"
        # Your staging deployment commands
    
    - name: Run integration tests
      run: npm run test:integration

  deploy-production:
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    environment: production
    
    steps:
    - uses: actions/checkout@v4
    
    - name: Deploy to Production
      run: |
        echo "Deploying to production environment"
        # Your production deployment commands
    
    - name: Health check
      run: |
        curl -f https://your-app.com/health || exit 1
```

### Branch Protection Rules

Set up branch protection via GitHub CLI:

```bash
# Protect main branch
gh api repos/:owner/:repo/branches/main/protection \
  --method PUT \
  --field required_status_checks='{"strict":true,"contexts":["test","security-scan"]}' \
  --field enforce_admins=true \
  --field required_pull_request_reviews='{"required_approving_review_count":2,"dismiss_stale_reviews":true}' \
  --field restrictions=null
```

## Professional DevOps Best Practices

### 1. Repository Structure

```
.github/
├── workflows/
│   ├── ci.yml
│   ├── deploy.yml
│   ├── security.yml
│   └── release.yml
├── ISSUE_TEMPLATE/
│   ├── bug_report.md
│   └── feature_request.md
└── pull_request_template.md
```

### 2. Secrets Management

```bash
# Add secrets via GitHub CLI
gh secret set DATABASE_URL --body "postgresql://user:pass@host:5432/db"
gh secret set AWS_ACCESS_KEY_ID --body "your-access-key"
gh secret set SLACK_WEBHOOK --body "https://hooks.slack.com/..."
```

### 3. Quality Gates

Implement quality gates in your workflows:

```yaml
- name: Quality Gate
  run: |
    if [ ${{ steps.test.outputs.coverage }} -lt 80 ]; then
      echo "Coverage below 80%"
      exit 1
    fi
```

### 4. Notification Strategy

```yaml
- name: Notify on failure
  if: failure()
  uses: rtCamp/action-slack-notify@v2
  env:
    SLACK_WEBHOOK: ${{ secrets.SLACK_WEBHOOK }}
    SLACK_MESSAGE: 'Deployment failed for ${{ github.sha }}'
```

### 5. Rollback Strategy

```yaml
- name: Rollback on failure
  if: failure()
  run: |
    echo "Rolling back to previous version"
    # Implement rollback logic
```

### 6. Monitoring and Observability

```yaml
- name: Send deployment metrics
  run: |
    curl -X POST "https://api.datadog.com/api/v1/events" \
    -H "Content-Type: application/json" \
    -H "DD-API-KEY: ${{ secrets.DATADOG_API_KEY }}" \
    -d '{
      "title": "Deployment Completed",
      "text": "Successfully deployed ${{ github.sha }}",
      "tags": ["deployment", "production"]
    }'
```

### 7. Pull Request Templates

Create `.github/pull_request_template.md`:

```markdown
## Summary
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Manual testing completed

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] Appropriate labels added
```

This comprehensive workflow ensures code quality, security, and reliable deployments while maintaining team collaboration and visibility throughout the development lifecycle.