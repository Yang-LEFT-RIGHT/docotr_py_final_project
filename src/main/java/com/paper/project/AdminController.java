package com.paper.project;

import com.paper.BBM.UserManager;
import com.paper.Entity.Admins;
import com.paper.Entity.LoginRequest;

import org.springframework.web.bind.annotation.*;
import org.springframework.stereotype.Controller;

import com.paper.Entity.Students;

import java.sql.SQLException;
import java.util.HashMap;
import java.util.Map;
import java.util.List;

@Controller
public class AdminController {
    @PostMapping("api/admin/studentinfo")
    @ResponseBody
    public List<Students> adminLogin(@RequestBody LoginRequest loginRequest) throws ClassNotFoundException, SQLException{
        UserManager usermanager=null;
        List<Students> students=null;
        try{
            usermanager=new UserManager();
            students=usermanager.fetch_info_Stu_all();
        }finally{
            if (usermanager != null) {
                usermanager.close();
            }
        }
        return students;
    }
    @PostMapping("api/admin/studentinfo/update")
    @ResponseBody
    public Map<String,Object> adminUpdate(@RequestBody List<Students> students) throws ClassNotFoundException, SQLException{
        UserManager usermanager=null;
        Map<String,Object> response=new HashMap<>();
        try{
            usermanager=new UserManager();
            for(Students student:students){
                usermanager.insert_info_Stu(student);
            }
            response.put("success", true);
        }finally{
            if (usermanager != null) {
                usermanager.close();
            }
        }
        return response;
    }
}
