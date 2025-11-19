FROM --platform=linux/amd64 node:22-alpine

RUN apk --no-cache add curl

COPY index.js /bundle/index.js
EXPOSE 8080
CMD ["node", "/bundle/index.js"]
