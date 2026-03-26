// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract CertificateVerification {
    address public admin;

    constructor() {
        admin = msg.sender;
    }

    struct Certificate {
        string id;
        string studentName;
        string courseName;
        string issueDate;
        bool isValid;
    }

    mapping(string => Certificate) private certificates;

    function issueCertificate(
        string memory _id,
        string memory _studentName,
        string memory _courseName,
        string memory _issueDate
    ) public {
        require(msg.sender == admin, "Only admin can issue certificates");
        require(!certificates[_id].isValid, "Certificate already exists");

        certificates[_id] = Certificate(
            _id,
            _studentName,
            _courseName,
            _issueDate,
            true
        );
    }

    function verifyCertificate(string memory _id)
        public
        view
        returns (
            string memory,
            string memory,
            string memory,
            bool
        )
    {
        Certificate memory cert = certificates[_id];
        return (
            cert.studentName,
            cert.courseName,
            cert.issueDate,
            cert.isValid
        );
    }
}