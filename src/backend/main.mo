import Text "mo:core/Text";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import List "mo:core/List";
import Array "mo:core/Array";
import Principal "mo:core/Principal";

actor {
  type Location = {
    country : Text;
    city : Text;
    streetAddress : Text;
  };

  type ContactPerson = {
    name : Text;
    email : Text;
    phone : Text;
  };

  type ProductQuantity = {
    productId : Text;
    quantity : Nat;
  };

  type SalesInquiry = {
    id : Nat;
    customerPrincipal : Principal;
    deliveryLocation : Location;
    products : [ProductQuantity];
    contactPerson : ContactPerson;
    additionalRequirements : Text;
    preferredContactMethod : Text;
    status : Status;
  };

  type InquiryData = {
    deliveryLocation : Location;
    products : [ProductQuantity];
    contactPerson : ContactPerson;
    additionalRequirements : Text;
    preferredContactMethod : Text;
  };

  type Status = {
    #pending;
    #reviewed;
    #quoted;
    #closed;
  };

  type PublicSalesInquiry = {
    id : Nat;
    deliveryLocation : Location;
    products : [ProductQuantity];
    contactPerson : ContactPerson;
    additionalRequirements : Text;
    preferredContactMethod : Text;
    status : Status;
  };

  module PublicSalesInquiry {
    public func compare(inquiry1 : PublicSalesInquiry, inquiry2 : PublicSalesInquiry) : Order.Order {
      Nat.compare(inquiry1.id, inquiry2.id);
    };
  };

  let inquiries = Map.empty<Nat, SalesInquiry>();
  var inquiryId = 0;

  public shared ({ caller }) func submitInquiry(
    deliveryLocation : Location,
    products : [ProductQuantity],
    contactPerson : ContactPerson,
    additionalRequirements : Text,
    preferredContactMethod : Text,
  ) : async () {
    if (products.size() == 0) {
      Runtime.trap("At least one product must be specified in the inquiry");
    };

    let inquiry : SalesInquiry = {
      id = inquiryId;
      customerPrincipal = caller;
      deliveryLocation;
      products;
      contactPerson;
      additionalRequirements;
      preferredContactMethod;
      status = #pending;
    };

    inquiries.add(inquiryId, inquiry);
    inquiryId += 1;
  };

  func getPublicInquiry(inquiry : SalesInquiry) : PublicSalesInquiry {
    {
      id = inquiry.id;
      deliveryLocation = inquiry.deliveryLocation;
      products = inquiry.products;
      contactPerson = inquiry.contactPerson;
      additionalRequirements = inquiry.additionalRequirements;
      preferredContactMethod = inquiry.preferredContactMethod;
      status = inquiry.status;
    };
  };

  func getCurrentInquiry(caller : Principal) : PublicSalesInquiry {
    let currentInquiry = inquiries.values().find(
      func(inquiry) {
        inquiry.customerPrincipal == caller and inquiry.status == #pending
      }
    );

    switch (currentInquiry) {
      case (null) {
        Runtime.trap("Current sales inquiry not found for user");
      };
      case (?inquiry) {
        getPublicInquiry(inquiry);
      };
    };
  };

  public query ({ caller }) func getCurrentUserInquiry() : async PublicSalesInquiry {
    getCurrentInquiry(caller);
  };

  public shared ({ caller }) func updateCurrentUserInquiry(
    deliveryLocation : Location,
    products : [ProductQuantity],
    contactPerson : ContactPerson,
    additionalRequirements : Text,
    preferredContactMethod : Text,
  ) : async PublicSalesInquiry {
    let currentInquiry = getCurrentInquiry(caller);

    let updatedInquiry : SalesInquiry = {
      id = currentInquiry.id;
      customerPrincipal = caller;
      deliveryLocation;
      products;
      contactPerson;
      additionalRequirements;
      preferredContactMethod;
      status = currentInquiry.status;
    };

    inquiries.add(currentInquiry.id, updatedInquiry);
    getPublicInquiry(updatedInquiry);
  };

  public shared ({ caller }) func cancelCurrentInquiry() : async () {
    let currentInquiry = getCurrentInquiry(caller);

    switch (inquiries.get(currentInquiry.id)) {
      case (null) {
        Runtime.trap("Inquiry does not exist");
      };
      case (?_) {
        inquiries.remove(currentInquiry.id);
      };
    };
  };

  public query ({ caller }) func getUserInquiries() : async [PublicSalesInquiry] {
    if (inquiries.isEmpty()) {
      Runtime.trap("No sales inquiries found");
    };

    let userInquiries = inquiries.values().toArray().filter(
      func(inquiry) {
        inquiry.customerPrincipal == caller
      }
    );

    if (userInquiries.size() == 0) {
      Runtime.trap("No sales inquiries found for user");
    };

    userInquiries.map(
      func(inquiry) { getPublicInquiry(inquiry) }
    );
  };

  public shared ({ caller }) func submitContactForm(
    name : Text,
    email : Text,
    message : Text,
  ) : async () {
    if (name.size() == 0 or email.size() == 0 or message.size() == 0) {
      Runtime.trap("All fields are required for the contact form");
    };

    // Normally, you would send an email or store the message for later retrieval
  };
};
