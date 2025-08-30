document.addEventListener('DOMContentLoaded', function() {
    // Find all code blocks and add copy functionality
    const codeBlocks = document.querySelectorAll('.code-block');
    
    codeBlocks.forEach(function(codeBlock) {
        const copyBtn = codeBlock.querySelector('.copy-btn');
        const codeElement = codeBlock.querySelector('code');
        
        if (copyBtn && codeElement) {
            copyBtn.addEventListener('click', function() {
                // Get the text content of the code element
                const textToCopy = codeElement.textContent;
                
                // Use the Clipboard API to copy the text
                navigator.clipboard.writeText(textToCopy).then(function() {
                    // Show success feedback
                    const originalText = copyBtn.textContent;
                    copyBtn.textContent = 'Copied!';
                    copyBtn.classList.add('copied');
                    
                    // Reset button after 2 seconds
                    setTimeout(function() {
                        copyBtn.textContent = originalText;
                        copyBtn.classList.remove('copied');
                    }, 2000);
                }).catch(function(err) {
                    // Fallback for older browsers
                    console.error('Failed to copy text: ', err);
                    
                    // Create a temporary textarea element
                    const textarea = document.createElement('textarea');
                    textarea.value = textToCopy;
                    document.body.appendChild(textarea);
                    textarea.select();
                    
                    try {
                        document.execCommand('copy');
                        const originalText = copyBtn.textContent;
                        copyBtn.textContent = 'Copied!';
                        copyBtn.classList.add('copied');
                        
                        setTimeout(function() {
                            copyBtn.textContent = originalText;
                            copyBtn.classList.remove('copied');
                        }, 2000);
                    } catch (fallbackErr) {
                        console.error('Fallback copy failed: ', fallbackErr);
                        copyBtn.textContent = 'Copy failed';
                        setTimeout(function() {
                            copyBtn.textContent = 'Copy';
                        }, 2000);
                    }
                    
                    document.body.removeChild(textarea);
                });
            });
        }
    });
    
    // Smooth scrolling for navigation links (fallback for older browsers)
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    
    navLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add active state to navigation based on scroll position
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('.section');
        const navLinks = document.querySelectorAll('.nav-menu a');
        
        let currentSection = '';
        
        sections.forEach(function(section) {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            
            if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(function(link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + currentSection) {
                link.classList.add('active');
            }
        });
    });
});

