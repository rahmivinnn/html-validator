# HTML Validator

A client-side HTML validator that checks for syntax errors and HTML5 compliance. This tool provides real-time feedback on HTML code without requiring external dependencies.

## Features

- Real-time HTML validation
- Syntax error detection
- HTML5 compliance checking
- Responsive design for desktop and mobile
- No external dependencies
- Detailed error reporting with line numbers

## Validation Checks

### Syntax Errors
- Unclosed tags
- Mismatched opening/closing tags
- Malformed tags
- Self-closing tag validation

### HTML5 Compliance
- DOCTYPE declaration
- Required HTML structure (html, head, body)
- Charset declaration
- Viewport meta tag for mobile responsiveness
- Title element

### Best Practices
- Deprecated tag detection
- Missing alt attributes on images
- Inline style warnings
- Accessibility considerations

## Usage

1. Open `index.html` in your web browser
2. Enter HTML code in the text area
3. Click "Validate HTML" button
4. Review validation results

## File Structure

```
html-validator/
 index.html          # Main HTML interface
 style.css           # CSS styling
 validator.js        # JavaScript validation logic
 README.md          # Documentation
```

## Browser Compatibility

Works in all modern browsers that support:
- ES5 JavaScript
- CSS3
- HTML5

## Examples

### Valid HTML
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Page</title>
</head>
<body>
    <h1>Hello World</h1>
    <p>This is valid HTML.</p>
</body>
</html>
```

### Common Issues Detected
- Missing DOCTYPE
- Unclosed tags
- Missing alt attributes
- Deprecated elements
- Missing meta tags

## Development

This is a client-side application. No server setup required. Simply open `index.html` in a web browser.

## License

MIT License
