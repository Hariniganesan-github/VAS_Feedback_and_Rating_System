package com.app.repository;





import com.app.model.Feedback;



import org.springframework.data.jpa.repository.JpaRepository;



import org.springframework.data.jpa.repository.Query;



import java.util.List;





public interface FeedbackRepository extends JpaRepository<Feedback, Integer> {



    List<Feedback> findByUserId(Integer userId);





    // New method for overall feedback calculation



    @Query("SELECT AVG(f.network), AVG(f.communication), AVG(f.bandwidth), AVG(f.serviceProviderCare), AVG(f.overallSatisfaction) FROM Feedback f")



    Object[] getAverageFeedbacks();



}