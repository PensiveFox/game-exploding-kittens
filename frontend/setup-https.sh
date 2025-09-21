#!/bin/bash

# HTTPS Setup Script for Next.js Development
# This script sets up HTTPS using mkcert for local development

echo "🔐 Setting up HTTPS for Next.js development..."

# Check if mkcert is installed
if ! command -v mkcert &> /dev/null; then
    echo "📦 Installing mkcert..."
    
    # Install mkcert based on OS
    if [[ "$OSTYPE" == "linux-gnu"* ]]; then
        # Linux
        if command -v apt &> /dev/null; then
            # Ubuntu/Debian
            sudo apt update
            sudo apt install libnss3-tools
            curl -JLO "https://dl.filippo.io/mkcert/latest?for=linux/amd64"
            chmod +x mkcert-v*-linux-amd64
            sudo mv mkcert-v*-linux-amd64 /usr/local/bin/mkcert
        elif command -v yum &> /dev/null; then
            # CentOS/RHEL
            sudo yum install nss-tools
            curl -JLO "https://dl.filippo.io/mkcert/latest?for=linux/amd64"
            chmod +x mkcert-v*-linux-amd64
            sudo mv mkcert-v*-linux-amd64 /usr/local/bin/mkcert
        fi
    elif [[ "$OSTYPE" == "darwin"* ]]; then
        # macOS
        if command -v brew &> /dev/null; then
            brew install mkcert
        else
            echo "❌ Please install Homebrew first: https://brew.sh/"
            exit 1
        fi
    elif [[ "$OSTYPE" == "msys" || "$OSTYPE" == "cygwin" ]]; then
        # Windows
        echo "📝 For Windows, please install mkcert manually:"
        echo "   1. Download from: https://github.com/FiloSottile/mkcert/releases"
        echo "   2. Add to PATH"
        echo "   3. Run this script again"
        exit 1
    fi
fi

# Create certificates directory
mkdir -p certs

# Install local CA
echo "🏛️ Installing local Certificate Authority..."
mkcert -install

# Generate certificates for localhost
echo "📜 Generating SSL certificates..."
mkcert -key-file certs/localhost-key.pem -cert-file certs/localhost.pem localhost 127.0.0.1 ::1

# Create .env.local with HTTPS settings
echo "⚙️ Creating .env.local with HTTPS configuration..."
cat > .env.local << EOF
# HTTPS Development Settings
HTTPS=true
SSL_CRT_FILE=./certs/localhost.pem
SSL_KEY_FILE=./certs/localhost-key.pem

# Next.js HTTPS Configuration
NEXT_PUBLIC_HTTPS_ENABLED=true
EOF

echo "✅ HTTPS setup completed!"
echo ""
echo "📋 Next steps:"
echo "   1. Run: npm run dev"
echo "   2. Open: https://localhost:3000"
echo "   3. Accept the certificate in your browser"
echo ""
echo "🎯 Your QR Scanner will now work with full camera access!"
