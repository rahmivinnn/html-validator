// HTML Validator - Working version
document.addEventListener('DOMContentLoaded', function() {
    const htmlInput = document.getElementById('html-input');
    const validateBtn = document.getElementById('validate-btn');
    const validationStatus = document.getElementById('validation-status');
    const errorList = document.getElementById('error-list');
    const successMessage = document.getElementById('success-message');
    
    function updateStatus(type, icon, text) {
        validationStatus.className = 'status-' + type;
        validationStatus.querySelector('.status-icon').textContent = icon;
        validationStatus.querySelector('.status-text').textContent = text;
    }
    
    function clearResults() {
        errorList.innerHTML = '';
        successMessage.style.display = 'none';
        updateStatus('pending', '', 'Ready to validate');
    }
    
    function validateHTML() {
        const htmlContent = htmlInput.value.trim();
        
        if (!htmlContent) {
            showError('Empty input', 'Please enter some HTML code to validate.');
            return;
        }
        
        updateStatus('validating', '', 'Validating...');
        
        setTimeout(function() {
            const errors = performValidation(htmlContent);
            displayResults(errors);
        }, 500);
    }
    
    function performValidation(html) {
        const errors = [];
        
        // Check for basic syntax errors
        errors.push.apply(errors, checkBasicSyntax(html));
        
        // Check for HTML5 compliance
        errors.push.apply(errors, checkHTML5Compliance(html));
        
        // Check for common issues
        errors.push.apply(errors, checkCommonIssues(html));
        
        return errors;
    }
    
    function checkBasicSyntax(html) {
        const errors = [];
        
        // Check for unclosed tags
        const openTags = [];
        const tagRegex = /<\/?([a-zA-Z][a-zA-Z0-9]*)\b[^>]*>/g;
        let match;
        
        while ((match = tagRegex.exec(html)) !== null) {
            const fullTag = match[0];
            const tagName = match[1].toLowerCase();
            const isClosing = fullTag.startsWith('</');
            
            if (isClosing) {
                if (openTags.length === 0) {
                    errors.push({
                        type: 'Syntax Error',
                        message: 'Closing tag found without matching opening tag: ' + fullTag,
                        line: getLineNumber(html, match.index)
                    });
                } else {
                    const lastOpen = openTags.pop();
                    if (lastOpen !== tagName) {
                        errors.push({
                            type: 'Syntax Error',
                            message: 'Mismatched tags: expected </' + lastOpen + '> but found ' + fullTag,
                            line: getLineNumber(html, match.index)
                        });
                    }
                }
            } else {
                if (isSelfClosingTag(tagName) || fullTag.endsWith('/>')) {
                    continue;
                }
                openTags.push(tagName);
            }
        }
        
        openTags.forEach(function(tagName) {
            errors.push({
                type: 'Syntax Error',
                message: 'Unclosed tag: <' + tagName + '>',
                line: 'End of document'
            });
        });
        
        return errors;
    }
    
    function checkHTML5Compliance(html) {
        const errors = [];
        
        if (!html.toLowerCase().includes('<!doctype')) {
            errors.push({
                type: 'HTML5 Compliance',
                message: 'Missing DOCTYPE declaration. Use <!DOCTYPE html> for HTML5',
                line: 'Beginning of document'
            });
        }
        
        if (!html.toLowerCase().includes('<html')) {
            errors.push({
                type: 'HTML5 Compliance',
                message: 'Missing <html> root element',
                line: 'Beginning of document'
            });
        }
        
        if (!html.toLowerCase().includes('<head')) {
            errors.push({
                type: 'HTML5 Compliance',
                message: 'Missing <head> element',
                line: 'Document structure'
            });
        }
        
        if (!html.toLowerCase().includes('<body')) {
            errors.push({
                type: 'HTML5 Compliance',
                message: 'Missing <body> element',
                line: 'Document structure'
            });
        }
        
        if (!html.toLowerCase().includes('charset')) {
            errors.push({
                type: 'HTML5 Compliance',
                message: 'Missing charset declaration. Add <meta charset="UTF-8"> in <head>',
                line: 'Head section'
            });
        }
        
        if (!html.toLowerCase().includes('viewport')) {
            errors.push({
                type: 'HTML5 Compliance',
                message: 'Missing viewport meta tag for mobile responsiveness',
                line: 'Head section'
            });
        }
        
        return errors;
    }
    
    function checkCommonIssues(html) {
        const errors = [];
        
        const deprecatedTags = ['center', 'font', 'marquee', 'blink', 'applet', 'basefont', 'dir', 'isindex', 'menu', 's', 'strike', 'u'];
        deprecatedTags.forEach(function(tag) {
            const regex = new RegExp('<' + tag + '\\b', 'gi');
            if (regex.test(html)) {
                errors.push({
                    type: 'Deprecated Element',
                    message: 'Deprecated tag <' + tag + '> found. Use CSS alternatives instead',
                    line: 'Various locations'
                });
            }
        });
        
        const imgRegex = /<img[^>]*>/gi;
        let imgMatch;
        while ((imgMatch = imgRegex.exec(html)) !== null) {
            if (!imgMatch[0].toLowerCase().includes('alt=')) {
                errors.push({
                    type: 'Accessibility Issue',
                    message: 'Image missing alt attribute. Add alt="description" for accessibility',
                    line: getLineNumber(html, imgMatch.index)
                });
            }
        }
        
        if (html.includes('style=')) {
            errors.push({
                type: 'Best Practice',
                message: 'Inline styles detected. Consider using external CSS for better maintainability',
                line: 'Various locations'
            });
        }
        
        if (!html.toLowerCase().includes('<title')) {
            errors.push({
                type: 'HTML5 Compliance',
                message: 'Missing <title> element in <head>',
                line: 'Head section'
            });
        }
        
        return errors;
    }
    
    function isSelfClosingTag(tagName) {
        const selfClosingTags = ['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr'];
        return selfClosingTags.includes(tagName.toLowerCase());
    }
    
    function getLineNumber(html, index) {
        if (index === -1) return 'Unknown';
        return html.substring(0, index).split('\n').length;
    }
    
    function displayResults(errors) {
        errorList.innerHTML = '';
        successMessage.style.display = 'none';
        
        if (errors.length === 0) {
            updateStatus('success', '', 'Validation complete - No errors found!');
            successMessage.style.display = 'block';
        } else {
            updateStatus('error', '', 'Found ' + errors.length + ' error(s)');
            errors.forEach(function(error) {
                addErrorItem(error);
            });
        }
    }
    
    function addErrorItem(error) {
        const errorItem = document.createElement('div');
        errorItem.className = 'error-item';
        
        errorItem.innerHTML = '<div class="error-type">' + error.type + '</div>' +
                             '<div class="error-message">' + error.message + '</div>' +
                             '<div class="error-line">Line: ' + error.line + '</div>';
        
        errorList.appendChild(errorItem);
    }
    
    function showError(type, message) {
        updateStatus('error', '', 'Validation failed');
        errorList.innerHTML = '<div class="error-item">' +
                             '<div class="error-type">' + type + '</div>' +
                             '<div class="error-message">' + message + '</div>' +
                             '</div>';
    }
    
    // Event listeners
    validateBtn.addEventListener('click', validateHTML);
    htmlInput.addEventListener('input', clearResults);
});
