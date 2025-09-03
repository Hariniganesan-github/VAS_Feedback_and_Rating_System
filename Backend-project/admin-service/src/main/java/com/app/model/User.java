package com.app.model;





import java.time.LocalDate;





import jakarta.persistence.*;





@Entity



@Table(name="users")



public class User {





    @Id



    @GeneratedValue(strategy = GenerationType.IDENTITY)



    private Integer userid;





    private String username;



    private String phoneNumber;



    private String email;





    private String usertype;  // postpaid, prepaid, admin



    private String location;



    private LocalDate createdAt;



    private String password;

    

    private String status; // "pending", "approved", "rejected"







    // Getters and Setters



    public Integer getUserid() { return userid; }



    public void setUserid(Integer userid) { this.userid = userid; }





    public String getUsername() { return username; }



    public void setUsername(String username) { this.username = username; }





    public String getPhoneNumber() { return phoneNumber; }



    public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }





    public String getEmail() { return email; }



    public void setEmail(String email) { this.email = email; }





    public String getUsertype() { return usertype; }



    public void setUsertype(String usertype) { this.usertype = usertype; }





    public String getLocation() { return location; }



    public void setLocation(String location) { this.location = location; }





    public LocalDate getCreatedAt() { return createdAt; }



    public void setCreatedAt(LocalDate createdAt) { this.createdAt = createdAt; }





    public String getPassword() { return password; }



    public void setPassword(String password) { this.password = password; }

    

    public String getStatus() {

        return status;

    }



    public void setStatus(String status) {

        this.status = status;

    }





}




