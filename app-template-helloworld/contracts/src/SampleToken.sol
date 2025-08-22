// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract SampleToken is ERC20 {
    constructor() ERC20("Sample Token", "SAMPLE") {
        _mint(msg.sender, 1000000 * 10**decimals());
    }
}
