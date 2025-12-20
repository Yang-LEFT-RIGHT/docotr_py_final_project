package com.paper.project;

import java.sql.SQLException;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;
import java.util.HashMap;
import java.util.Map;

import com.paper.BBM.UserManager;
import com.paper.Entity.Students;
import com.paper.Entity.Admins;



import com.paper.Entity.LoginRequest;



@Controller
public class LoginController {
    @PostMapping("api/login/student")
    @ResponseBody
    public Object login(@RequestBody LoginRequest loginRequest) throws ClassNotFoundException, SQLException{
        Students student=new Students();
        UserManager usermanager=null;

        try {
            usermanager=new UserManager();

            if(loginRequest.getRole().equals("student")){
                student.setStudent_id(loginRequest.getUsername());
                student.setPassword(loginRequest.getPassword());
                if(usermanager.login_Stu(student)){
                    student=usermanager.fetch_info_Stu(student.getStudent_id());
                    Map<String,Object> response=new HashMap<>();
                    response.put("message", "登录成功");
                    response.put("code",1);
                    response.put("student",student);
                    return response;
                }
                else{
                    Map<String,Object> response=new HashMap<>();
                    response.put("message", "用户名或密码错误");
                    response.put("code",0);
                    return response;
                }
            }
            else{
                Map<String,Object> response=new HashMap<>();
                response.put("message", "角色错误");
                response.put("code",0);
                return response;
            }
        } finally {
            // 确保关闭数据库连接
            if (usermanager != null) {
                usermanager.close();
            }
        }
    }
    @PostMapping("api/login/teacher")
    @ResponseBody
    public Object loginTeacher(@RequestBody LoginRequest loginRequest) throws ClassNotFoundException, SQLException{
        Admins admin=new Admins();
        UserManager usermanager=null;
        try {
            usermanager=new UserManager();
            if(loginRequest.getRole().equals("admin")){
                admin.setEmployee_id(loginRequest.getUsername());
                admin.setPassword_hash(loginRequest.getPassword());
                if(usermanager.login_Admin(admin)){
                    admin=usermanager.fetch_info_Admin(admin.getEmployee_id());
                    Map<String,Object> response=new HashMap<>();
                    response.put("message", "登录成功");
                    response.put("code",1);
                    response.put("admin",admin);
                    return response;
                }
                else{
                    Map<String,Object> response=new HashMap<>();
                    response.put("message", "用户名或密码错误");
                    response.put("code",0);
                    return response;
                }
            }
            else{
                Map<String,Object> response=new HashMap<>();
                response.put("message", "角色错误");
                response.put("code",0);
                return response;
            }
        } finally {
            // 确保关闭数据库连接
            if (usermanager != null) {
                usermanager.close();
            }
        }
    }
}