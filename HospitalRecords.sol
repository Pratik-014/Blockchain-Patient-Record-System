// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract HospitalRecords {
    address public admin;

    constructor() {
        admin = msg.sender;
    }

    struct Patient {
        string id;
        string name;
        string disease;
        string admissionDate;
        string doctor;
        bool exists;
        bool isDischarged;
    }

    mapping(string => Patient) private patients;

    function addPatient(
        string memory _id,
        string memory _name,
        string memory _disease,
        string memory _admissionDate,
        string memory _doctor
    ) public {
        require(msg.sender == admin, "Only admin can add patient");
        require(!patients[_id].exists, "Patient already exists");

        patients[_id] = Patient(
            _id,
            _name,
            _disease,
            _admissionDate,
            _doctor,
            true,
            false
        );
    }

    function dischargePatient(string memory _id) public {
        require(msg.sender == admin, "Only admin");
        require(patients[_id].exists, "Patient not found");
        require(!patients[_id].isDischarged, "Already discharged");

        patients[_id].isDischarged = true;
    }

    function getPatient(string memory _id)
        public
        view
        returns (
            string memory,
            string memory,
            string memory,
            string memory,
            bool,
            bool
        )
    {
        Patient memory p = patients[_id];

        return (
            p.name,
            p.disease,
            p.admissionDate,
            p.doctor,
            p.exists,
            p.isDischarged
        );
    }
}