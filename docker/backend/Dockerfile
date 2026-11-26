# Imagem do backend: PHP 8.4 + extensões que o Laravel precisa + Composer
FROM php:8.4-cli

# git/unzip: usados pelo Composer para baixar pacotes
# pdo_mysql: permite o PHP conversar com o MySQL
RUN apt-get update \
 && apt-get install -y --no-install-recommends git unzip libzip-dev \
 && docker-php-ext-install pdo_mysql zip \
 && rm -rf /var/lib/apt/lists/*

# Composer (gerenciador de pacotes do PHP), copiado da imagem oficial
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html
