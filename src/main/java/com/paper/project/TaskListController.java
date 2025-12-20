package com.paper.project;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.ResponseBody;

import com.paper.BBM.TaskManager;
import com.paper.Entity.Scholarship_jobs;

import java.sql.SQLException;
import java.util.List;

@Controller
public class TaskListController {
    //获取所有任务信息
    @PostMapping("/api/tasks")
    @ResponseBody
    public List<Scholarship_jobs> tasklist() {
        List<Scholarship_jobs> tasks = null;
        TaskManager taskmanager=null;
        try {
            taskmanager = new TaskManager();
            tasks = taskmanager.getAllTask();
        } catch (SQLException | ClassNotFoundException e) {
            e.printStackTrace();
        }finally{
            if(taskmanager!=null){
                taskmanager.close();
            }
        }
        System.out.println(tasks.size());
        return tasks;
    }
    //获取单个任务信息（如任务详情）
    @PostMapping("/api/tasks/")
    @ResponseBody
    public Scholarship_jobs taskdetail(int id) {
        Scholarship_jobs task = null;
        TaskManager taskmanager=null;
        try {
            taskmanager = new TaskManager();
            task = taskmanager.getTaskById(id);
        } catch (SQLException | ClassNotFoundException e) {
            e.printStackTrace();
        }finally{
            if(taskmanager!=null){
                taskmanager.close();
            }
        }
        return task;
    }
    //创建任务
    @PostMapping("/api/create_tasks")
    @ResponseBody
    public Object create_task(Scholarship_jobs task) {
        TaskManager taskmanager=null;
        boolean result;
        try {
            taskmanager = new TaskManager();
            result = taskmanager.createTask(task);
        } catch (SQLException | ClassNotFoundException e) {
            e.printStackTrace();
            result=false;
        }finally{
            if(taskmanager!=null){
                taskmanager.close();
            }
        }
        // 使用普通HashMap替代匿名内部类，避免effectively final问题
        java.util.HashMap<String, Object> response = new java.util.HashMap<>();
        response.put("success", result);
        return response;
    }
    //更新任务状态(仅有open和closed两种状态)
    @PostMapping("/api/tasks/status")
    @ResponseBody
    public Object update_task_status(int id,String status) {
        TaskManager taskmanager=null;
        boolean result;
        try {
            taskmanager = new TaskManager();
            result = taskmanager.updateTaskStatus(id, status);
        } catch (SQLException | ClassNotFoundException e) {
            e.printStackTrace();
            result=false;
        }finally{
            if(taskmanager!=null){
                taskmanager.close();
            }
        }
        // 使用普通HashMap替代匿名内部类，避免effectively final问题
        java.util.HashMap<String, Object> response = new java.util.HashMap<>();
        response.put("success", result);
        return response;
    }
}