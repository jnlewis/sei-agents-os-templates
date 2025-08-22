export const SEI_CHAIN_CONFIG = {
  chainId: 'pacific-1',
  chainName: 'Sei Network',
  rpc: 'https://rpc.pacific-1.sei.io',
  rest: 'https://rest.pacific-1.sei.io',
  bip44: {
    coinType: 118,
  },
  bech32Config: {
    bech32PrefixAccAddr: 'sei',
    bech32PrefixAccPub: 'seipub',
    bech32PrefixValAddr: 'seivaloper',
    bech32PrefixValPub: 'seivaloperpub',
    bech32PrefixConsAddr: 'seivalcons',
    bech32PrefixConsPub: 'seivalconspub',
  },
  currencies: [
    {
      coinDenom: 'SEI',
      coinMinimalDenom: 'usei',
      coinDecimals: 6,
    },
  ],
  feeCurrencies: [
    {
      coinDenom: 'SEI',
      coinMinimalDenom: 'usei',
      coinDecimals: 6,
      gasPriceStep: {
        low: 0.02,
        average: 0.025,
        high: 0.03,
      },
    },
  ],
  stakeCurrency: {
    coinDenom: 'SEI',
    coinMinimalDenom: 'usei',
    coinDecimals: 6,
  },
};

export const suggestChain = async () => {
  if (window.keplr) {
    try {
      await window.keplr.experimentalSuggestChain(SEI_CHAIN_CONFIG);
    } catch (error) {
      console.error('Failed to suggest chain:', error);
    }
  }
};
