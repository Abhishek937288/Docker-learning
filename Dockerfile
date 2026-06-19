# use node.js alpine  as base image
FROM node:20-alpine

# set working directory
WORKDIR /app

#copy package files first for better caching
COPY package*.json ./

#install dependencies
RUN npm ci --omit=dev

# copy application code
COPY . .

#Build the ts application if
#RUN npm run build

#expose port 
EXPOSE 5000

#start the application
CMD ["npm", "start"]

