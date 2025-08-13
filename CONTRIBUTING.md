# Contributing to Compliance Framework Visualization

We love your input! We want to make contributing to this project as easy and transparent as possible, whether it's:

- Reporting a bug
- Discussing the current state of the code
- Submitting a fix
- Proposing new features
- Becoming a maintainer

## We Develop with Github
We use github to host code, to track issues and feature requests, as well as accept pull requests.

## We Use [Github Flow](https://guides.github.com/introduction/flow/index.html), So All Code Changes Happen Through Pull Requests
Pull requests are the best way to propose changes to the codebase. We actively welcome your pull requests:

1. Fork the repo and create your branch from `main`.
2. If you've added code that should be tested, add tests.
3. If you've changed APIs, update the documentation.
4. Ensure the test suite passes.
5. Make sure your code follows the existing style.
6. Issue that pull request!

## Any contributions you make will be under the MIT Software License
In short, when you submit code changes, your submissions are understood to be under the same [MIT License](http://choosealicense.com/licenses/mit/) that covers the project. Feel free to contact the maintainers if that's a concern.

## Report bugs using Github's [issues](https://github.com/yourusername/compliance-framework-visualization/issues)
We use GitHub issues to track public bugs. Report a bug by [opening a new issue](); it's that easy!

## Write bug reports with detail, background, and sample code

**Great Bug Reports** tend to have:

- A quick summary and/or background
- Steps to reproduce
  - Be specific!
  - Give sample code if you can
- What you expected would happen
- What actually happens
- Notes (possibly including why you think this might be happening, or stuff you tried that didn't work)

## Code Style Guidelines

* Use 4 spaces for indentation rather than tabs
* Keep functions small and focused
* Use meaningful variable and function names
* Comment complex logic
* Follow existing patterns in the codebase

## Adding New Features

### Adding a New Compliance Standard

1. Add the standard data to `js/data.js`:
```javascript
'standard-id': {
    title: "Standard Full Name",
    description: "Brief description",
    keyRequirements: [
        "Requirement 1",
        "Requirement 2"
    ],
    executiveImpact: {
        'CEO': "Impact description",
        'COO': "Impact description",
        // etc.
    },
    integrationPoints: [
        "Integration point 1",
        "Integration point 2"
    ]
}
```

2. Add corresponding CSS class in `css/styles.css`:
```css
.standard-id { 
    border-color: #yourcolor; 
    color: #yourcolor; 
}
```

3. Add the visual card in `index.html`

### Adding a New Executive Role

1. Add to `executiveData` in `js/data.js`
2. Add the visual node in `index.html`
3. Update the matrix table if needed

## License
By contributing, you agree that your contributions will be licensed under its MIT License.

## References
This document was adapted from the open-source contribution guidelines for [Facebook's Draft](https://github.com/facebook/draft-js/blob/a9316a723f9e918afde44dea68b5f9f39b7d9b00/CONTRIBUTING.md)