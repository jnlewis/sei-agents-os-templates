// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract HelloWorld {
    string public message;
    address public owner;
    mapping(address => string) public userMessages;
    
    event MessageUpdated(address indexed user, string message);
    
    constructor(string memory _initialMessage) {
        message = _initialMessage;
        owner = msg.sender;
    }
    
    function updateMessage(string memory _newMessage) public {
        message = _newMessage;
        userMessages[msg.sender] = _newMessage;
        emit MessageUpdated(msg.sender, _newMessage);
    }
    
    function getUserMessage(address _user) public view returns (string memory) {
        return userMessages[_user];
    }
}