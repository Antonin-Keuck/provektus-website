#!/bin/bash

echo "🔍 Vérification du site Provektus..."

# Vérifier que le serveur répond
echo "📡 Test de connexion au serveur..."
if curl -s http://localhost:3000 > /dev/null; then
    echo "✅ Serveur accessible"
else
    echo "❌ Serveur inaccessible"
    exit 1
fi

# Vérifier le titre
echo "📄 Vérification du titre..."
TITLE=$(curl -s http://localhost:3000 | grep -o '<title>.*</title>' | sed 's/<title>\(.*\)<\/title>/\1/')
if [[ "$TITLE" == *"Provektus"* ]]; then
    echo "✅ Titre correct: $TITLE"
else
    echo "❌ Titre incorrect: $TITLE"
fi

# Vérifier les styles Tailwind
echo "🎨 Vérification des styles Tailwind..."
if curl -s http://localhost:3000 | grep -q "bg-primary-500"; then
    echo "✅ Classes Tailwind détectées"
else
    echo "❌ Classes Tailwind manquantes"
fi

# Vérifier les polices Google Fonts
echo "🔤 Vérification des polices..."
if curl -s http://localhost:3000 | grep -q "fonts.googleapis.com"; then
    echo "✅ Google Fonts détectées"
else
    echo "❌ Google Fonts manquantes"
fi

# Vérifier la structure HTML
echo "🏗️ Vérification de la structure..."
if curl -s http://localhost:3000 | grep -q "<main"; then
    echo "✅ Structure HTML correcte"
else
    echo "❌ Structure HTML incorrecte"
fi

echo ""
echo "🎉 Vérification terminée !"
echo "🌐 Site accessible sur: http://localhost:3000"
