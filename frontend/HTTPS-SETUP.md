# 🔐 HTTPS Development Setup

This guide helps you set up HTTPS for local development to enable full camera access for the QR Scanner component.

## 🎯 Why HTTPS?

Modern browsers require HTTPS to access camera and microphone for security reasons. Without HTTPS, the QR Scanner will fall back to detection algorithms instead of using the camera directly.

## 🚀 Quick Setup

### 1. Run the setup script
```bash
npm run setup:https
```

### 2. Start the HTTPS development server
```bash
npm run dev:https
```

### 3. Open your browser
Navigate to: `https://localhost:3000`

**Note:** Your browser will show a security warning for the self-signed certificate. Click "Advanced" → "Proceed to localhost" to continue.

## 📋 Manual Setup (Alternative)

If the automatic setup doesn't work, you can set up HTTPS manually:

### Install mkcert

**Linux (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install libnss3-tools
curl -JLO "https://dl.filippo.io/mkcert/latest?for=linux/amd64"
chmod +x mkcert-v*-linux-amd64
sudo mv mkcert-v*-linux-amd64 /usr/local/bin/mkcert
```

**macOS:**
```bash
brew install mkcert
```

**Windows:**
Download from: https://github.com/FiloSottile/mkcert/releases

### Generate Certificates

```bash
# Create certificates directory
mkdir -p certs

# Install local CA
mkcert -install

# Generate certificates
mkcert -key-file certs/localhost-key.pem -cert-file certs/localhost.pem localhost 127.0.0.1 ::1
```

### Create Environment File

Create `.env.local`:
```env
# HTTPS Development Settings
HTTPS=true
SSL_CRT_FILE=./certs/localhost.pem
SSL_KEY_FILE=./certs/localhost-key.pem

# Next.js HTTPS Configuration
NEXT_PUBLIC_HTTPS_ENABLED=true
```

## 🔧 Available Scripts

- `npm run setup:https` - Automatic HTTPS setup
- `npm run dev:https` - Start HTTPS development server
- `npm run dev` - Regular HTTP development server

## 🎯 Testing QR Scanner

1. Open `https://localhost:3000/tea`
2. Click "Scan QR Code" 
3. Allow camera access when prompted
4. The QR scanner should now work with full camera access!

## 🐛 Troubleshooting

### Certificate Issues
- **Problem:** Browser shows "Not Secure"
- **Solution:** Make sure you ran `mkcert -install` and restart your browser

### Camera Access Denied
- **Problem:** Camera permission denied
- **Solution:** Check browser settings and ensure you're using HTTPS

### Port Already in Use
- **Problem:** Port 3000 is busy
- **Solution:** Set custom port: `PORT=3001 npm run dev:https`

## 🔒 Security Notes

- Certificates are only valid for local development
- Never commit certificates to version control (they're in `.gitignore`)
- Production should use proper SSL certificates from a CA

## 📱 Mobile Testing

To test on mobile devices:

1. Find your local IP: `ip addr show` (Linux) or `ipconfig` (Windows)
2. Generate certificate for your IP:
   ```bash
   mkcert -key-file certs/mobile-key.pem -cert-file certs/mobile.pem localhost 127.0.0.1 ::1 192.168.1.XXX
   ```
3. Access via: `https://192.168.1.XXX:3000`
4. Install the CA certificate on your mobile device
