# Compliance Framework Visualization

An interactive web application that visualizes the relationship between executive roles and compliance standards in an integrated quality assurance program.

![Compliance Framework Visualization](preview.png)

## Overview

This application provides a comprehensive view of how ISO standards, CMMI frameworks, and cybersecurity compliance requirements intersect with executive responsibilities. It's designed to help CTOs and quality officers communicate the importance of integrated compliance to executive teams.

## Features

- **Interactive Executive Dashboard**: Visual representation of C-suite roles and their compliance responsibilities
- **Standards Deep Dive**: Detailed information on 8 major compliance frameworks
- **Impact Matrix**: At-a-glance view of how each standard affects each executive role
- **Integration Process**: Step-by-step guide for implementing an integrated compliance program
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Compliance Standards Covered

- ISO 9001:2015 (Quality Management)
- ISO 27001:2022 (Information Security)
- ISO 20000-1:2018 (Service Management)
- CMMI for Software
- CMMI for Development
- SCRM/CSCRM (Supply Chain Risk Management)
- CMMC Level 1 (Basic Cyber Hygiene)
- CMMC Level 2 (Advanced Cyber Hygiene)

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/compliance-framework-visualization.git
   cd compliance-framework-visualization
   ```

2. No build process required! This is a pure HTML/CSS/JavaScript application.

3. Open `index.html` in a web browser or serve it using any static web server.

## Usage

### Local Development
Simply open `index.html` in your web browser:
```bash
# On Windows
start index.html

# On Mac
open index.html

# On Linux
xdg-open index.html
```

### Web Server Deployment
For production deployment, serve the files using any static web server:

#### Using Python (if installed):
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

#### Using Node.js (if installed):
```bash
npx serve
```

#### Using GitHub Pages:
1. Push this repository to GitHub
2. Go to Settings → Pages
3. Select source branch and folder
4. Your app will be available at `https://yourusername.github.io/compliance-framework-visualization/`

## Project Structure

```
compliance-framework-visualization/
├── index.html          # Main HTML file
├── css/
│   └── styles.css     # All styling
├── js/
│   ├── data.js        # Compliance and executive data
│   └── app.js         # Application logic
├── README.md          # This file
└── LICENSE           # MIT License
```

## Customization

### Adding New Compliance Standards
Edit `js/data.js` and add to the `complianceData` object:
```javascript
'your-standard': {
    title: "Your Standard Name",
    description: "Description",
    keyRequirements: [...],
    executiveImpact: {...},
    integrationPoints: [...]
}
```

### Modifying Executive Roles
Edit `js/data.js` and modify the `executiveData` object.

### Styling Changes
All styles are in `css/styles.css`. The color scheme uses:
- Primary: `#00d4ff` (cyan)
- Background: `#0a0a0a` (near black)
- Cards: `#1a1a2e` (dark blue)

## Browser Compatibility

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Designed for CTOs and Quality Officers managing integrated compliance programs
- Inspired by the need to visualize complex compliance relationships
- Built with vanilla JavaScript for maximum compatibility

## Support

For questions or support, please open an issue in the GitHub repository.

---

Made with ❤️ for breaking the box through empowerment in compliance management