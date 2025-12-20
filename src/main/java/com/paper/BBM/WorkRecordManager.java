package com.paper.BBM;

import java.sql.ResultSet;
import java.sql.SQLException;
import com.paper.DTO.StudentCreditInfo;

import com.paper.DBM.MySQLHelper;
import com.paper.Entity.Work_records;
import java.util.List;
import java.util.Map;
import java.util.ArrayList;
import java.util.HashMap;
import java.sql.ResultSet;


public class WorkRecordManager {
    private MySQLHelper mysqlhelper;
    public WorkRecordManager() throws SQLException, ClassNotFoundException{
        this.mysqlhelper = new MySQLHelper();
    }
    public void insert_info_Workcredit(Work_records workcredit) throws ClassNotFoundException, SQLException{
        String sql="INSERT INTO work_records (student_id, workload_credits,academic_year,semester) VALUES (?,?,?,?)";
        mysqlhelper.executeSQL(sql, workcredit.getStudent_id(), workcredit.getWorkload_credits(),workcredit.getAcademic_year(),workcredit.getSemester());
        System.out.println("插入工作记录成功");
    }
    public void confirm_Workcredit(int record_id,int confirmed_by) throws ClassNotFoundException, SQLException{
        String sql="UPDATE work_records SET confirmation_status='confirmed',confirmed_by=?,confirmed_at=NOW() WHERE record_id=?";
        mysqlhelper.executeSQL(sql, confirmed_by,record_id);
        System.out.println("确认工作记录成功");
    }
    public void reject_Workcredit(int record_id,int confirmed_by) throws ClassNotFoundException, SQLException{
        String sql="UPDATE work_records SET confirmation_status='rejected',confirmed_by=?,confirmed_at=NOW() WHERE record_id=?";
        mysqlhelper.executeSQL(sql, confirmed_by,record_id);
        System.out.println("拒绝工作记录成功");
    }
    public List<Work_records> get_Workcredit(String student_id) throws ClassNotFoundException, SQLException{
        String sql="SELECT * FROM work_records WHERE student_id=?";
        List<Work_records> workcredit_list=null;
        Map<String,Object> map=mysqlhelper.executeSQLWithSelect(sql, student_id);
        ResultSet set=null;
        try {
            if(map.get("result") != null){
                set = (ResultSet) map.get("result");
                // 检查是否有结果
                while(set.next()){
                    Work_records workcredit=new Work_records();
                    workcredit.setRecord_id(set.getInt("record_id"));
                    workcredit.setStudent_id(set.getString("student_id"));
                    workcredit.setWorkload_credits(set.getDouble("workload_credits"));
                    workcredit.setAcademic_year(set.getString("academic_year"));
                    workcredit.setSemester(set.getString("semester"));
                    workcredit.setConfirmation_status(set.getString("confirmation_status"));
                    workcredit.setConfirmed_by(set.getInt("confirmed_by"));
                    workcredit.setConfirmed_at(set.getDate("confirmed_at").toLocalDate());
                    workcredit.setCreated_at(set.getDate("created_at").toLocalDate());
                    workcredit_list.add(workcredit);
                }
            }
        } finally {
            // 关闭ResultSet
            if (set != null) {
                try {
                    set.close();
                } catch (SQLException e) {
                    e.printStackTrace();
                }
            }
        }
        System.out.println("查询工作记录成功");
        return workcredit_list;
    }

    public List<StudentCreditInfo> get_AllStudentCredit() throws ClassNotFoundException, SQLException{
        String sql="SELECT student_id, SUM(workload_credits) AS total_credits FROM work_records WHERE confirmation_status='confirmed' GROUP BY student_id";
        List<StudentCreditInfo> credit_list=null;
        Map<String,Object> map=mysqlhelper.executeSQLWithSelect(sql);
        ResultSet set=null;
        try {
            if(map.get("result") != null){
                set = (ResultSet) map.get("result");
                // 检查是否有结果
                while(set.next()){
                    StudentCreditInfo credit=new StudentCreditInfo();
                    credit.setName(set.getString("student_id"));
                    credit.setCredit(set.getInt("total_credits"));
                    credit_list.add(credit);
                }
            }
        } finally {
            // 关闭ResultSet
            if (set != null) {
                try {
                    set.close();
                } catch (SQLException e) {
                    e.printStackTrace();
                }
            }
        }
        System.out.println("查询所有学生工作记录成功");
        return credit_list;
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
