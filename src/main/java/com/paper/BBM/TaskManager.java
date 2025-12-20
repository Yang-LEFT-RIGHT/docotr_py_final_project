package com.paper.BBM;

import com.paper.DBM.MySQLHelper;
import com.paper.Entity.Applications;


import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.HashMap;
import java.util.Map;
import java.util.List;
import java.util.ArrayList;

import com.paper.Entity.Scholarship_jobs;

public class TaskManager {
    private MySQLHelper mysqlhelper;
    public TaskManager() throws SQLException, ClassNotFoundException{
        this.mysqlhelper = new MySQLHelper();
    }
    public List<Scholarship_jobs> getAllTask() throws SQLException{
        String sql = "SELECT * FROM scholarship_jobs";
        List<Scholarship_jobs> tasks = new ArrayList<>();
        Map<String, Object> map = mysqlhelper.executeSQLWithSelect(sql);
        ResultSet rs = null;
        try{
            rs = (ResultSet) map.get("result");
            while (rs.next()){
            Scholarship_jobs task = new Scholarship_jobs();
            task.setJob_id(rs.getInt("job_id"));
            task.setTitle(rs.getString("title"));
            task.setIs_teaching_assistant(rs.getBoolean("is_teaching_assistant"));
            task.setWork_type(rs.getString("work_type"));
            task.setAcademic_year(rs.getString("academic_year"));
            task.setDescription(rs.getString("description"));
            task.setRequired_number(rs.getInt("required_number"));
            task.setWorkload_credits(rs.getDouble("workload_credits"));
            task.setPublisher_id(rs.getInt("publisher_id"));
            task.setStatus(rs.getString("status"));
            task.setApplication_deadline(rs.getDate("application_deadline").toLocalDate());
            tasks.add(task);
            }
        }finally{
            if (rs != null) {
                try {
                    rs.close();
                } catch (SQLException e) {
                    e.printStackTrace();
                }
            }
        }
    
        return tasks;
    }
    public Scholarship_jobs getTaskById(int id) throws SQLException{
        String sql = "SELECT * FROM scholarship_jobs where job_id=?";
        Map<String, Object> map = mysqlhelper.executeSQLWithSelect(sql,id);
        ResultSet rs = null;
        Scholarship_jobs task = null;
        try{
            rs = (ResultSet) map.get("result");
            while (rs.next()){
            task = new Scholarship_jobs();
            task.setJob_id(rs.getInt("job_id"));
            task.setTitle(rs.getString("title"));
            task.setIs_teaching_assistant(rs.getBoolean("is_teaching_assistant"));
            task.setWork_type(rs.getString("work_type"));
            task.setAcademic_year(rs.getString("academic_year"));
            task.setDescription(rs.getString("description"));
            task.setRequired_number(rs.getInt("required_number"));
            task.setWorkload_credits(rs.getDouble("workload_credits"));
            task.setPublisher_id(rs.getInt("publisher_id"));
            task.setStatus(rs.getString("status"));
            task.setApplication_deadline(rs.getDate("application_deadline").toLocalDate());
            }
        }finally{
            if (rs != null) {
                try {
                    rs.close();
                } catch (SQLException e) {
                    e.printStackTrace();
                }
            }
        }
        return task;
    }

    public boolean createTask(Scholarship_jobs task) throws SQLException{
        String sql = "INSERT INTO scholarship_jobs (title, is_teaching_assistant, work_type, academic_year, description, required_number, workload_credits, publisher_id, status, application_deadline) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
        Object[] params = { task.getTitle(), task.getIs_teaching_assistant(), task.getWork_type(), task.getAcademic_year(), task.getDescription(), task.getRequired_number(), task.getWorkload_credits(), task.getPublisher_id(), task.getStatus(), task.getApplication_deadline() };
        try{
            mysqlhelper.executeSQL(sql, params);
        } catch (Exception e) {
            e.printStackTrace();
            return false;
        }
        return true;
    }
    //学生端申请任务
    public void addTaskApplication(Applications application) throws SQLException{
        String sql = "INSERT INTO applications (job_id, student_id, status, confirmed_with_teacher) VALUES (?, ?, ?, ?)";
        Object[] params = { application.getJob_id(), application.getStudent_id(), application.getStatus(), application.getConfirmed_with_teacher() };
        mysqlhelper.executeSQL(sql, params);
    }
    //教师审核任务申请
    public void auditTaskApplication(Applications application) throws SQLException{
        String sql = "UPDATE applications SET status=? WHERE application_id=?";
        Object[] params = { application.getStatus(), application.getApplication_id() };
        mysqlhelper.executeSQL(sql, params);
    }
    //更新任务状态(仅有open和closed两种状态)
    public boolean updateTaskStatus(int id,String status) throws SQLException{
        String sql = "UPDATE scholarship_jobs SET status=? WHERE job_id=?";
        Object[] params = { status, id };
        try{
            mysqlhelper.executeSQL(sql, params);
        } catch (Exception e) {
            e.printStackTrace();
            return false;
        }
        return true;
    }
    //获取任务申请统计
    public Object getApplicationStats() throws SQLException{
        int count_under_review=0;
        int count_accepted=0;
        int count_rejected=0;
        String sql_num_under_review = "SELECT count(*) as count FROM applications WHERE status='under_review'";
        Map<String, Object> map_num_under_review = mysqlhelper.executeSQLWithSelect(sql_num_under_review);
        ResultSet rs_num_under_review = (ResultSet) map_num_under_review.get("result");
        if (rs_num_under_review.next()){
            count_under_review = rs_num_under_review.getInt("count");
        }
        String sql_num_accepted = "SELECT count(*) as count FROM applications WHERE status='accepted'";
        Map<String, Object> map_num_accepted = mysqlhelper.executeSQLWithSelect(sql_num_accepted);
        ResultSet rs_num_accepted = (ResultSet) map_num_accepted.get("result");
        if (rs_num_accepted.next()){
            count_accepted = rs_num_accepted.getInt("count");
        }
        String sql_num_rejected = "SELECT count(*) as count FROM applications WHERE status='rejected'";
        Map<String, Object> map_num_rejected = mysqlhelper.executeSQLWithSelect(sql_num_rejected);
        ResultSet rs_num_rejected = (ResultSet) map_num_rejected.get("result");
        if (rs_num_rejected.next()){
            count_rejected = rs_num_rejected.getInt("count");
        }
        Map<String, Object> stats = new HashMap<>();
        stats.put("under_review", count_under_review);
        stats.put("accepted", count_accepted);
        stats.put("rejected", count_rejected);
        return stats;
    }
    public List<Applications> getApplicationUnder_review() throws SQLException{
        String sql = "SELECT *,count(*) as count FROM applications WHERE status='under_review'";
        Map<String, Object> map = mysqlhelper.executeSQLWithSelect(sql);
        ResultSet rs = (ResultSet) map.get("result");
        List<Applications> applications = new ArrayList<>();
        while (rs.next()){
            Applications app = new Applications();
            app.setApplication_id(rs.getInt("application_id"));
            app.setJob_id(rs.getInt("job_id"));
            app.setStudent_id(rs.getString("student_id"));
            app.setStatus(rs.getString("status"));
            app.setConfirmed_with_teacher(rs.getBoolean("confirmed_with_teacher"));
            applications.add(app);
        }
        return applications;
    }
    public List<Applications> getApplicationAccepted() throws SQLException{
        String sql = "SELECT *,count(*) as count FROM applications WHERE status='accepted'";
        Map<String, Object> map = mysqlhelper.executeSQLWithSelect(sql);
        ResultSet rs = (ResultSet) map.get("result");
        List<Applications> applications = new ArrayList<>();
        while (rs.next()){
            Applications app = new Applications();
            app.setApplication_id(rs.getInt("application_id"));
            app.setJob_id(rs.getInt("job_id"));
            app.setStudent_id(rs.getString("student_id"));
            app.setStatus(rs.getString("status"));
            app.setConfirmed_with_teacher(rs.getBoolean("confirmed_with_teacher"));
            applications.add(app);
        }
        return applications;
    }
    //获取已拒绝任务申请
    public List<Applications> getApplicationRejected() throws SQLException{
        String sql = "SELECT *,count(*) as count FROM applications WHERE status='rejected'";
        Map<String, Object> map = mysqlhelper.executeSQLWithSelect(sql);
        ResultSet rs = (ResultSet) map.get("result");
        List<Applications> applications = new ArrayList<>();
        while (rs.next()){
            Applications app = new Applications();
            app.setApplication_id(rs.getInt("application_id"));
            app.setJob_id(rs.getInt("job_id"));
            app.setStudent_id(rs.getString("student_id"));
            app.setStatus(rs.getString("status"));
            app.setConfirmed_with_teacher(rs.getBoolean("confirmed_with_teacher"));
            applications.add(app);
        }
        return applications;
    }
    public void close() {
        if (mysqlhelper != null) {
            try {
                mysqlhelper.close();
                System.out.println("数据库连接已关闭");
            } catch (Exception e) {
                System.err.println("关闭数据库连接失败: " + e.getMessage());
                e.printStackTrace();
            }
        }
    }
}
