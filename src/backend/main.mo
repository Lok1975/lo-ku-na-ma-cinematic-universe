import Array "mo:core/Array";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Blob "mo:core/Blob";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Initialize the access control state
  func initAccessControlState() : AccessControl.AccessControlState {
    AccessControl.initState();
  };

  let accessControlState = initAccessControlState();
  include MixinAuthorization(accessControlState);

  // User Profile Type
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  // Helper function for admin-only operations
  func adminOnly(caller : Principal) {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
  };

  // User Profile Functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Types and comparison modules
  module Project {
    public type ProjectType = {
      #film;
      #series;
      #show;
    };

    public type Status = {
      #development;
      #production;
      #released;
    };

    public type Project = {
      id : Nat;
      title : Text;
      projectType : ProjectType;
      year : Nat;
      genre : Text;
      synopsis : Text;
      status : Status;
      coverImageUrl : Text;
      trailerUrl : Text;
      featured : Bool;
      createdAt : Int;
    };

    public func compareByYear(a : Project, b : Project) : Order.Order {
      Nat.compare(a.year, b.year);
    };

    public func compareByCreationTime(a : Project, b : Project) : Order.Order {
      Int.compare(a.createdAt, b.createdAt);
    };
  };

  module InvestorContent {
    public type Content = {
      id : Nat;
      title : Text;
      body : Text;
      createdAt : Int;
    };
  };

  var nextProjectId = 1;
  var nextInvestorContentId = 1;

  let projects = Map.empty<Nat, Project.Project>();
  let investorContent = Map.empty<Nat, InvestorContent.Content>();
  var investorRoomPasswordHash : ?Blob = null;

  // Project functions - Admin only for create/update/delete
  public shared ({ caller }) func createProject(project : Project.Project) : async Nat {
    adminOnly(caller);
    let id = nextProjectId;
    let newProject : Project.Project = { project with id };
    projects.add(id, newProject);
    nextProjectId += 1;
    id;
  };

  public shared ({ caller }) func updateProject(id : Nat, updatedProject : Project.Project) : async () {
    adminOnly(caller);
    switch (projects.get(id)) {
      case (null) { Runtime.trap("Project not found") };
      case (?_) {
        projects.add(id, { updatedProject with id });
      };
    };
  };

  public shared ({ caller }) func deleteProject(id : Nat) : async () {
    adminOnly(caller);
    if (not projects.containsKey(id)) {
      Runtime.trap("Project not found");
    };
    projects.remove(id);
  };

  // Public project queries - no authorization needed
  public query func getProject(id : Nat) : async Project.Project {
    switch (projects.get(id)) {
      case (null) { Runtime.trap("Project not found") };
      case (?project) { project };
    };
  };

  public query func listProjects() : async [Project.Project] {
    projects.values().toArray();
  };

  public query func listFeaturedProjects() : async [Project.Project] {
    projects.values().toArray().filter(func(p) { p.featured });
  };

  public query func listProjectsByType(projectType : Project.ProjectType) : async [Project.Project] {
    projects.values().toArray().filter(func(p) { p.projectType == projectType });
  };

  public query func listProjectsByStatus(status : Project.Status) : async [Project.Project] {
    projects.values().toArray().filter(func(p) { p.status == status });
  };

  // Investor Room functions - Admin only for management
  public shared ({ caller }) func setInvestorRoomPasswordHash(passwordHash : Blob) : async () {
    adminOnly(caller);
    investorRoomPasswordHash := ?passwordHash;
  };

  module Hasher {
    public func compare(a : Blob, b : Blob) : Order.Order {
      Blob.compare(a, b);
    };
  };

  func verifyPasswordHash(passwordHash : Blob) : Bool {
    switch (investorRoomPasswordHash) {
      case (null) { false };
      case (?storedHash) { passwordHash == storedHash };
    };
  };

  public shared ({ caller }) func createInvestorContent(title : Text, body : Text) : async Nat {
    adminOnly(caller);
    let id = nextInvestorContentId;
    let content : InvestorContent.Content = {
      id;
      title;
      body;
      createdAt = Time.now();
    };
    investorContent.add(id, content);
    nextInvestorContentId += 1;
    id;
  };

  public shared ({ caller }) func updateInvestorContent(id : Nat, title : Text, body : Text) : async () {
    adminOnly(caller);
    switch (investorContent.get(id)) {
      case (null) { Runtime.trap("Content not found") };
      case (?existing) {
        let updatedContent : InvestorContent.Content = {
          id;
          title;
          body;
          createdAt = existing.createdAt;
        };
        investorContent.add(id, updatedContent);
      };
    };
  };

  public shared ({ caller }) func deleteInvestorContent(id : Nat) : async () {
    adminOnly(caller);
    if (not investorContent.containsKey(id)) {
      Runtime.trap("Content not found");
    };
    investorContent.remove(id);
  };

  // Password-gated investor content access
  public query func getInvestorContent(passwordHash : Blob) : async [InvestorContent.Content] {
    if (not verifyPasswordHash(passwordHash)) {
      Runtime.trap("Invalid password");
    };
    investorContent.values().toArray();
  };
};
