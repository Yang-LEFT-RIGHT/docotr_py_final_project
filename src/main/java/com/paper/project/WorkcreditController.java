package com.paper.project;

import com.paper.BBM.WorkRecordManager;
import com.paper.Entity.Work_records;
import org.springframework.web.bind.annotation.*;
import org.springframework.stereotype.Controller;

import java.sql.SQLException;
import java.util.HashMap;
import java.util.Map;
import java.util.List;
import com.paper.DTO.ConfirmWorkInfo;
import com.paper.DTO.StudentCreditInfo;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller
public class WorkcreditController {
    @PostMapping("api/workcredit/update")
    @ResponseBody
    public Map<String,Object> workcreditUpdate(@RequestBody Work_records workcredit) throws ClassNotFoundException, SQLException{
        WorkRecordManager workrecordmanager=null;
        Map<String,Object> response=new HashMap<>();
        try{
            workrecordmanager=new WorkRecordManager();
            workrecordmanager.insert_info_Workcredit(workcredit);
            response.put("success", true);
        }catch(Exception e){
            response.put("success", false);
            response.put("error", e.getMessage());
        }finally{
            if (workrecordmanager != null) {
                workrecordmanager.close();
            }
        }
        return response;
    }

    @PostMapping("api/workcredit/confirm")
    @ResponseBody
    public Map<String,Object> workcreditConfirm(@RequestBody ConfirmWorkInfo confirmworkinfo) throws ClassNotFoundException, SQLException{
        WorkRecordManager workrecordmanager=null;
        Map<String,Object> response=new HashMap<>();
        try{
            workrecordmanager=new WorkRecordManager();
            workrecordmanager.confirm_Workcredit(confirmworkinfo.getRecord_id(),confirmworkinfo.getConfirmed_by());
            response.put("success", true);
        }catch(Exception e){
            response.put("success", false);
            response.put("error", e.getMessage());
        }finally{
            if (workrecordmanager != null) {
                workrecordmanager.close();
            }
        }
        return response;
    }

    @PostMapping("api/workcredit/reject")
    @ResponseBody
    public Map<String,Object> workcreditReject(@RequestBody ConfirmWorkInfo confirmworkinfo) throws ClassNotFoundException, SQLException{
        WorkRecordManager workrecordmanager=null;
        Map<String,Object> response=new HashMap<>();
        try{
            workrecordmanager=new WorkRecordManager();
            workrecordmanager.reject_Workcredit(confirmworkinfo.getRecord_id(),confirmworkinfo.getConfirmed_by());
            response.put("success", true);
        }catch(Exception e){
            response.put("success", false);
            response.put("error", e.getMessage());
        }finally{
            if (workrecordmanager != null) {
                workrecordmanager.close();
            }
        }
        return response;
    }

    @PostMapping("api/workcredit/stats/student")
    @ResponseBody
    public Map<String,Object> workcreditGet(@RequestBody String student_id) throws ClassNotFoundException, SQLException{
        WorkRecordManager workrecordmanager=null;
        Map<String,Object> response=new HashMap<>();
        List<Work_records> workcredit_list=null;
        try{
            workrecordmanager=new WorkRecordManager();
            workcredit_list=workrecordmanager.get_Workcredit(student_id);
            response.put("success", true);
            response.put("workcredit", workcredit_list);
        }catch(Exception e){
            response.put("success", false);
            response.put("error", e.getMessage());
        }finally{
            if (workrecordmanager != null) {
                workrecordmanager.close();
            }
        }
        return response;
    }

    @PostMapping("api/workcredit/stats/all_student_credit")
    @ResponseBody
    public Map<String,Object> workcreditAll() throws ClassNotFoundException, SQLException{
        WorkRecordManager workrecordmanager=null;
        Map<String,Object> response=new HashMap<>();
        List<StudentCreditInfo> credit_list=null;
        try{
            workrecordmanager=new WorkRecordManager();
            credit_list=workrecordmanager.get_AllStudentCredit();
            response.put("success", true);
            response.put("credit", credit_list);
        }catch(Exception e){
            response.put("success", false);
            response.put("error", e.getMessage());
        }finally{
            if (workrecordmanager != null) {
                workrecordmanager.close();
            }
        }
        return response;
    }
}
