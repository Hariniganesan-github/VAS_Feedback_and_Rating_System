package com.app.model;







import jakarta.persistence.*;



import lombok.Data;





@Data



@Entity



@Table(name = "feedbacks")



public class Feedback {





    @Id



    @GeneratedValue(strategy = GenerationType.IDENTITY)



    @Column(name = "feedbackid") // <-- matches your MySQL column



    private Integer feedbackId;





    @Column(name = "userid")      // matches MySQL column



    private Integer userId;





    private String username;



    private String email;





    @Column(name = "phone_number") 



    private String phoneNumber;





    private String usertype;



    private String location;





    @Column(name = "service_provider_care")



    private Integer serviceProviderCare;





    private Integer network;



    private Integer bandwidth;



    private Integer communication;





    @Column(name = "overall_satisfaction")



    private Integer overallSatisfaction;





    private String comments;





    







    // If Lombok is not working, manually add getters and setters:



    



    public Integer getFeedbackId() { return feedbackId; }



    public void setFeedbackId(Integer feedbackId) { this.feedbackId = feedbackId; }





    public Integer getUserId() { return userId; }



    public void setUserId(Integer userId) { this.userId = userId; }





    public String getUsername() { return username; }



    public void setUsername(String username) { this.username = username; }





    public String getEmail() { return email; }



    public void setEmail(String email) { this.email = email; }





    public String getPhoneNumber() { return phoneNumber; }



    public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }





    public String getUsertype() { return usertype; }



    public void setUsertype(String usertype) { this.usertype = usertype; }





    public String getLocation() { return location; }



    public void setLocation(String location) { this.location = location; }





    public Integer getServiceProviderCare() { return serviceProviderCare; }



    public void setServiceProviderCare(Integer serviceProviderCare) { this.serviceProviderCare = serviceProviderCare; }





    public Integer getNetwork() { return network; }



    public void setNetwork(Integer network) { this.network = network; }





    public Integer getBandwidth() { return bandwidth; }



    public void setBandwidth(Integer bandwidth) { this.bandwidth = bandwidth; }





    public Integer getCommunication() { return communication; }



    public void setCommunication(Integer communication) { this.communication = communication; }





    public Integer getOverallSatisfaction() { return overallSatisfaction; }



    public void setOverallSatisfaction(Integer overallSatisfaction) { this.overallSatisfaction = overallSatisfaction; }





    public String getComments() { return comments; }



    public void setComments(String comments) { this.comments = comments; }

}