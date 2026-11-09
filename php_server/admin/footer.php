        </main>
    </div>

    <?php require_once __DIR__ . '/components/image_picker.php'; ?>

    <script>
        // Copy to clipboard helper
        function copyToClipboard(text, btnElement) {
            navigator.clipboard.writeText(text).then(function() {
                const originalText = btnElement.innerText;
                btnElement.innerText = 'Copied!';
                btnElement.style.background = '#22c55e';
                btnElement.style.color = '#ffffff';
                setTimeout(() => {
                    btnElement.innerText = originalText;
                    btnElement.style.background = '';
                    btnElement.style.color = '';
                }, 1800);
            }).catch(function(err) {
                alert('Could not copy text: ' + err);
            });
        }

        // Auto dismiss flash alerts
        setTimeout(() => {
            const alert = document.querySelector('.alert');
            if (alert) {
                alert.style.transition = 'opacity 0.4s ease';
                alert.style.opacity = '0';
                setTimeout(() => alert.remove(), 400);
            }
        }, 4000);
    </script>
</body>
</html>

