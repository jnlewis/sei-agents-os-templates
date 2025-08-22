#!/bin/bash

# Check if network argument is provided
if [ -z "$1" ]; then
    echo "Usage: ./deploy-contract.sh [sei-testnet|sei-mainnet]"
    exit 1
fi

NETWORK=$1

# Validate network
if [ "$NETWORK" != "sei-testnet" ] && [ "$NETWORK" != "sei-mainnet" ]; then
    echo "Error: Network must be 'sei-testnet' or 'sei-mainnet'"
    exit 1
fi

echo "Deploying to $NETWORK..."

npx hardhat --config hardhat.config.cjs run scripts/deploy.js --network $NETWORK
