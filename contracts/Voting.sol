
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.21;

contract Voting {

    // ==========================================
    // 1. STATE VARIABLES
    // ==========================================

    // Stores the administrator's wallet address.
    // The administrator can manage candidates, voters, and the election.
    address public owner;

    // Tracks the election status.
    bool public electionStarted;
    bool public electionEnded;

    // Tracks which wallet addresses are registered voters.
    mapping(address => bool) public isRegisteredVoter;
        
    // Tracks whether each wallet has already voted
    mapping(address => bool) public hasVoted;

    // Stores the candidate ID selected by each voter
    mapping(address => uint256) public voterChoice;

    // ==========================================
    // 2. DATA STRUCTURES
    // ==========================================

    struct Candidate {
        uint256 id;
        string name;
        string description;
        uint256 voteCount;
    }

    // Stores all registered candidates.
    Candidate[] private candidates;


    // ==========================================
    // 3. EVENTS
    // ==========================================

    // The React frontend can listen for this event
    // and update the UI when a candidate is added.
    event CandidateAdded(
        uint256 candidateId,
        string name
    );


    // ==========================================
    // 4. CONSTRUCTOR
    // ==========================================

    constructor() {
        // msg.sender is the account deploying this contract.
        // That account becomes the administrator.
        owner = msg.sender;
    }


    // ==========================================
    // 5. MODIFIERS
    // ==========================================

    modifier onlyOwner() {
        require(
            msg.sender == owner,
            "Only the owner can perform this action"
        );
        _; // Execute the protected function body.
    }


    // ==========================================
    // 6. TEST FUNCTION
    // ==========================================

    function testAdminAccess()
        public
        view
        onlyOwner
        returns (string memory)
    {
        return "You are the administrator and can perform this action.";
    }


    // ==========================================
    // 7. CANDIDATE MANAGEMENT
    // ==========================================

    // Only the administrator can add candidates.
    function addCandidate(
        string memory _name,
        string memory _description
    ) public onlyOwner {

        // Prevent an empty candidate name.
        require(
            bytes(_name).length > 0,
            "Candidate name cannot be empty"
        );

        // Generate the next candidate ID.
        uint256 candidateId = candidates.length;

        // Store the new candidate.
        candidates.push(
            Candidate({
                id: candidateId,
                name: _name,
                description: _description,
                voteCount: 0
            })
        );

        // Notify the frontend that a candidate was added.
        emit CandidateAdded(candidateId, _name);
    }

    event VoteCast(address indexed voter, uint256 candidateId);

    // Return the total number of candidates.
    function getCandidateCount()
        public
        view
        returns (uint256)
    {
        return candidates.length;
    }


    // Retrieve candidate details using their ID.
    function getCandidate(uint256 _candidateId)
        public
        view
        returns (Candidate memory)
    {
        require(
            _candidateId < candidates.length,
            "Invalid candidate ID"
        );

        return candidates[_candidateId];
    }


    // ==========================================
    // 8. ELECTION MANAGEMENT
    // ==========================================

    // Only the administrator can start the election.
    function startElection() public onlyOwner {

        require(!electionStarted, "Election already started");
        require(!electionEnded, "Election already ended");
        require(candidates.length > 0, "No candidates available");

        electionStarted = true;
    }


    // Only the administrator can end the election.
    function endElection() public onlyOwner {

        require(electionStarted, "Election has not started");
        require(!electionEnded, "Election already ended");

        electionEnded = true;
    }

    function registerVoter(address _voter) public onlyOwner {
        require(_voter != address(0), "Invalid voter address");
        require(!isRegisteredVoter[_voter], "Voter already registered");
        require(!electionStarted, "Election already started");

        isRegisteredVoter[_voter] = true;
    }

    function vote(uint256 _candidateId) public {
        require(electionStarted, "Election is not active");
        require(!electionEnded, "Election has ended");
        require(isRegisteredVoter[msg.sender], "You are not registered");
        require(!hasVoted[msg.sender], "You have already voted");
        require(_candidateId < candidates.length, "Invalid candidate ID");

        hasVoted[msg.sender] = true;
        voterChoice[msg.sender] = _candidateId;
        candidates[_candidateId].voteCount++;

        emit VoteCast(msg.sender, _candidateId);
    }

}
