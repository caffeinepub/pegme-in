import List "mo:core/List";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // User roles
  // type Role = {
  //   #admin;
  //   #customer;
  //   #partner;
  // };
  // Booking status
  type BookingStatus = {
    #pending;
    #assigned;
    #inProgress;
    #completed;
    #cancelled;
  };

  type ServiceType = {
    #butler;
    #waiter;
  };

  type EventServiceType = {
    #venueBooking;
    #soundSystem;
    #lighting;
    #stageSetup;
    #billboardAds;
    #branding;
    #temporaryStructure;
    #eventManagement;
  };

  type FoodCombo = {
    vegPlatter : Bool;
    nonVegPlatter : Bool;
  };

  type PartyEssentials = {
    heatingConsole : Bool;
    waterDispenser : Bool;
    disposables : Bool;
  };

  public type Booking = {
    id : Nat;
    customer : Principal;
    serviceType : ?ServiceType;
    date : ?Text;
    timeSlab : ?Text;
    location : ?Text;
    contact : ?Text;
    notes : ?Text;
    status : BookingStatus;
    createdAt : Time.Time;
    partner : ?Nat;
    eventService : ?EventServiceType;
    foodCombos : ?FoodCombo;
    partyEssentials : ?PartyEssentials;
  };

  public type PartnerProfile = {
    id : Nat;
    principal : Principal;
    name : Text;
    serviceType : ServiceType;
    available : Bool;
  };

  public type UserProfile = {
    name : Text;
    isPartner : Bool;
    partnerId : ?Nat;
  };

  public type CreateBookingInput = {
    serviceType : ?ServiceType;
    date : ?Text;
    timeSlab : ?Text;
    location : ?Text;
    contact : ?Text;
    notes : ?Text;
    eventService : ?EventServiceType;
    foodCombos : ?FoodCombo;
    partyEssentials : ?PartyEssentials;
  };

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Persistent storage
  var nextBookingId = 0;
  let bookings = Map.empty<Nat, Booking>();
  let partnerAssignments = Map.empty<Nat, List.List<Nat>>();
  var nextPartnerId = 0;
  let partners = Map.empty<Nat, PartnerProfile>();
  let principalToPartnerId = Map.empty<Principal, Nat>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // User Profile Management (Required by frontend)
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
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
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Booking Management
  public shared ({ caller }) func createBooking(input : CreateBookingInput) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create bookings");
    };

    let bookingId = nextBookingId;
    let booking : Booking = {
      id = bookingId;
      customer = caller;
      serviceType = input.serviceType;
      date = input.date;
      timeSlab = input.timeSlab;
      location = input.location;
      contact = input.contact;
      notes = input.notes;
      status = #pending;
      createdAt = Time.now();
      partner = null;
      eventService = input.eventService;
      foodCombos = input.foodCombos;
      partyEssentials = input.partyEssentials;
    };
    bookings.add(bookingId, booking);
    nextBookingId += 1;
    bookingId;
  };

  public query ({ caller }) func getBooking(bookingId : Nat) : async Booking {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view bookings");
    };

    switch (bookings.get(bookingId)) {
      case (null) { Runtime.trap("Booking not found") };
      case (?booking) {
        // Users can view their own bookings
        if (booking.customer == caller) {
          return booking;
        };

        // Partners can view assigned bookings
        switch (principalToPartnerId.get(caller)) {
          case (?partnerId) {
            switch (booking.partner) {
              case (?assignedPartnerId) {
                if (partnerId == assignedPartnerId) {
                  return booking;
                };
              };
              case (null) {};
            };
          };
          case (null) {};
        };

        // Admins can view all bookings
        if (AccessControl.isAdmin(accessControlState, caller)) {
          return booking;
        };

        Runtime.trap("Unauthorized: Can only view your own bookings or assigned bookings");
      };
    };
  };

  public query ({ caller }) func getBookingsByCustomer(customer : Principal) : async [Booking] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view bookings");
    };

    // Users can only view their own bookings, admins can view any customer's bookings
    if (caller != customer and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own bookings");
    };

    bookings.values().toArray().filter(
      func(b) { b.customer == customer }
    );
  };

  public query ({ caller }) func getBookingsByPartner(partnerId : Nat) : async [Booking] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view bookings");
    };

    // Partners can only view their own assigned bookings, admins can view any partner's bookings
    switch (principalToPartnerId.get(caller)) {
      case (?callerPartnerId) {
        if (callerPartnerId != partnerId and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only view your own assigned bookings");
        };
      };
      case (null) {
        if (not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Only partners or admins can view partner bookings");
        };
      };
    };

    bookings.values().toArray().filter(
      func(b) {
        switch (b.partner) {
          case (?pId) { pId == partnerId };
          case (null) { false };
        };
      }
    );
  };

  public shared ({ caller }) func updateBookingStatus(bookingId : Nat, status : BookingStatus) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update bookings");
    };

    switch (bookings.get(bookingId)) {
      case (null) { Runtime.trap("Booking not found") };
      case (?booking) {
        if (booking.customer != caller) {
          Runtime.trap("Unauthorized: Only the booking owner can update the booking status");
        };
        let updatedBooking = {
          booking with status;
        };
        bookings.add(bookingId, updatedBooking);
      };
    };
  };

  // Partner Management
  public shared ({ caller }) func createPartnerProfile(name : Text, serviceType : ServiceType) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create partner profiles");
    };

    // Check if caller already has a partner profile
    switch (principalToPartnerId.get(caller)) {
      case (?_) { Runtime.trap("Partner profile already exists for this user") };
      case (null) {};
    };

    let partnerId = nextPartnerId;
    let profile : PartnerProfile = {
      id = partnerId;
      principal = caller;
      name;
      serviceType;
      available = true;
    };
    partners.add(partnerId, profile);
    principalToPartnerId.add(caller, partnerId);
    nextPartnerId += 1;

    // Update user profile to reflect partner status
    switch (userProfiles.get(caller)) {
      case (?userProfile) {
        let updatedProfile = {
          userProfile with
          isPartner = true;
          partnerId = ?partnerId;
        };
        userProfiles.add(caller, updatedProfile);
      };
      case (null) {
        let newProfile : UserProfile = {
          name;
          isPartner = true;
          partnerId = ?partnerId;
        };
        userProfiles.add(caller, newProfile);
      };
    };

    partnerId;
  };

  public query ({ caller }) func getPartnerProfile(partnerId : Nat) : async PartnerProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view partner profiles");
    };

    switch (partners.get(partnerId)) {
      case (null) { Runtime.trap("Partner not found") };
      case (?profile) { profile };
    };
  };

  public shared ({ caller }) func assignBookingToPartner(bookingId : Nat, partnerId : Nat) : async () {
    // Only admins can assign bookings to partners
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can assign bookings to partners");
    };

    switch (bookings.get(bookingId)) {
      case (null) { Runtime.trap("Booking not found") };
      case (?booking) {
        switch (partners.get(partnerId)) {
          case (null) { Runtime.trap("Partner not found") };
          case (?_) {
            let updatedBooking = {
              booking with
              partner = ?partnerId;
              status = #assigned;
            };
            bookings.add(bookingId, updatedBooking);

            switch (partnerAssignments.get(partnerId)) {
              case (null) {
                let newList = List.fromArray<Nat>([bookingId]);
                partnerAssignments.add(partnerId, newList);
              };
              case (?assignments) {
                let newList = List.fromArray<Nat>([bookingId]);
                partnerAssignments.add(partnerId, newList);
              };
            };
          };
        };
      };
    };
  };

  public query ({ caller }) func getBookingsByStatus(status : BookingStatus) : async [Booking] {
    // Only admins can view bookings by status (for management purposes)
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view bookings by status");
    };

    bookings.values().toArray().filter(
      func(b) { b.status == status }
    );
  };

  public shared ({ caller }) func updatePartnerAvailability(partnerId : Nat, available : Bool) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update partner availability");
    };

    switch (partners.get(partnerId)) {
      case (null) { Runtime.trap("Partner not found") };
      case (?profile) {
        if (profile.principal != caller) {
          Runtime.trap("Unauthorized: Only the partner owner can update availability");
        };
        let updatedProfile = {
          profile with available;
        };
        partners.add(partnerId, updatedProfile);
      };
    };
  };

  public shared ({ caller }) func updateBookingForPartner(bookingId : Nat, status : BookingStatus) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update booking status");
    };

    switch (bookings.get(bookingId)) {
      case (null) { Runtime.trap("Booking not found") };
      case (?booking) {
        switch (booking.partner) {
          case (null) { Runtime.trap("Booking not assigned to any partner") };
          case (?partnerId) {
            switch (partners.get(partnerId)) {
              case (null) { Runtime.trap("Partner not found") };
              case (?profile) {
                if (profile.principal != caller) {
                  Runtime.trap("Unauthorized: Only the assigned partner can update the booking");
                };
                let updatedBooking = { booking with status };
                bookings.add(bookingId, updatedBooking);
              };
            };
          };
        };
      };
    };
  };

  public query ({ caller }) func getPartnerAssignments(partnerId : Nat) : async [Nat] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view partner assignments");
    };

    // Partners can only view their own assignments, admins can view any partner's assignments
    switch (principalToPartnerId.get(caller)) {
      case (?callerPartnerId) {
        if (callerPartnerId != partnerId and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only view your own assignments");
        };
      };
      case (null) {
        if (not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Only partners or admins can view assignments");
        };
      };
    };

    switch (partnerAssignments.get(partnerId)) {
      case (null) { [] };
      case (?assignments) { assignments.toArray() };
    };
  };

  // Admin helper function to get all bookings
  public query ({ caller }) func getAllBookings() : async [Booking] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all bookings");
    };
    bookings.values().toArray();
  };

  // Admin helper function to get all partners
  public query ({ caller }) func getAllPartners() : async [PartnerProfile] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all partners");
    };
    partners.values().toArray();
  };
};
