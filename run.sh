docker build --platform linux/amd64 -t reloadingapi .
docker tag reloadingapi:latest 365509666075.dkr.ecr.us-east-1.amazonaws.com/reloadingapi:latest
aws ecr get-login-password --region us-east-1 --profile take | docker login --username AWS --password-stdin 365509666075.dkr.ecr.us-east-1.amazonaws.com
docker push 365509666075.dkr.ecr.us-east-1.amazonaws.com/reloadingapi:latest

