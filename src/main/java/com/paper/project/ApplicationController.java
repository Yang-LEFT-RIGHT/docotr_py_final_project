package com.paper.project;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseBody;

import com.paper.Entity.Applications;
import com.paper.BBM.TaskManager;

import java.sql.SQLException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Controller;

@Controller
public class ApplicationController {
    //学生确认任务（还需等待教师端审核）
    @PostMapping("api/application/confirm")
    @ResponseBody
    public String confirmTask(@RequestBody Applications application) {
        TaskManager taskManager =null;
        try {
            taskManager = new TaskManager();
            taskManager.addTaskApplication(application);
        } catch (SQLException | ClassNotFoundException e) {
            e.printStackTrace();
            System.out.println("申请存储失败");
            return "error";
        }finally{
            if (taskManager != null) {
                taskManager.close();
            }
        }
        return "success";
    }
    //教师审核任务申请(特别提醒，status只能为accepted或rejected)
    @PostMapping("api/application/audit")
    @ResponseBody
    public String auditTask(@RequestBody Applications application) {
        TaskManager taskManager =null;
        try {
            taskManager = new TaskManager();
            taskManager.auditTaskApplication(application);
        } catch (SQLException | ClassNotFoundException e) {
            e.printStackTrace();
            System.out.println("审核存储失败");
            return "error";
        }finally{
            if (taskManager != null) {
                taskManager.close();
            }
        }
        return "success";
    }
    //获取任务申请统计（包括待审核、已接受、已拒绝）
    @PostMapping("/api/application/stats")
    @ResponseBody
    public String getApplicationStats() {
        TaskManager taskManager =null;
        try {
            taskManager = new TaskManager();
            taskManager.getApplicationStats();
        } catch (SQLException | ClassNotFoundException e) {
            e.printStackTrace();
            System.out.println("获取申请统计失败");
            return "error";
        }finally{
            if (taskManager != null) {
                taskManager.close();
            }
        }
        return "success";
    }
    //获取待审核任务申请
    @PostMapping("/api/application/under_review")
    @ResponseBody
    public Object getApplicationUnder_review() {
        TaskManager taskManager =null;
        List<Applications> applications = null;
        Map<String, Object> map = new HashMap<>();
        try {
            taskManager = new TaskManager();
            applications = taskManager.getApplicationUnder_review();
            map.put("status", "success");
        } catch (SQLException | ClassNotFoundException e) {
            e.printStackTrace();
            System.out.println("获取待审核申请失败");
            map.put("status", "error");
        }finally{
            if (taskManager != null) {
                taskManager.close();
            }
        }
        map.put("applications", applications);
        return map;
    }
    //获取已接受任务申请
    @PostMapping("/api/application/accepted")
    @ResponseBody
    public Object getApplicationAccepted() {
        TaskManager taskManager =null;
        List<Applications> applications = null;
        Map<String, Object> map = new HashMap<>();
        try {
            taskManager = new TaskManager();
            applications = taskManager.getApplicationAccepted();
            map.put("status", "success");
        } catch (SQLException | ClassNotFoundException e) {
            e.printStackTrace();
            System.out.println("获取已接受申请失败");
            map.put("status", "error");
        }finally{
            if (taskManager != null) {
                taskManager.close();
            }
        }
        map.put("applications", applications);
        return map;
    }
    //获取已拒绝任务申请
    @PostMapping("/api/application/rejected")
    @ResponseBody
    public Object getApplicationRejected() {
        TaskManager taskManager =null;
        List<Applications> applications = null;
        Map<String, Object> map = new HashMap<>();
        try {
            taskManager = new TaskManager();
            applications = taskManager.getApplicationRejected();
            map.put("status", "success");
        } catch (SQLException | ClassNotFoundException e) {
            e.printStackTrace();
            System.out.println("获取已拒绝申请失败");
            map.put("status", "error");
        }finally{
            if (taskManager != null) {
                taskManager.close();
            }
        }
        map.put("applications", applications);
        return map;
    }
}
