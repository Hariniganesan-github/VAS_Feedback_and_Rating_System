package com.app.controller;







import com.app.model.Feedback;



import com.app.service.FeedbackService;



import com.google.common.net.MediaType;





import org.springframework.beans.factory.annotation.Autowired;



import org.springframework.http.ResponseEntity;



import org.springframework.web.bind.annotation.*;





import java.io.BufferedReader;



import java.io.File;



import java.io.FileInputStream;



import java.io.InputStream;



import java.io.InputStreamReader;



import java.util.List;





@RestController



@RequestMapping("/api/feedbacks")



public class FeedbackController {





    @Autowired



    private FeedbackService feedbackService;





    @GetMapping("/user/{userId}")



    public List<Feedback> getFeedbackByUser(@PathVariable Integer userId) {



        return feedbackService.getFeedbackByUserId(userId);



    }



   





    // New endpoint to get overall average feedback



    @GetMapping("/overall")



    public double getOverallAverageFeedback() {



        return feedbackService.getOverallAverageFeedback();



    }



    



    @PostMapping("/submit")



    public String submitFeedback(@RequestBody Feedback feedback) {



        return feedbackService.submitFeedback(feedback);



    }



}