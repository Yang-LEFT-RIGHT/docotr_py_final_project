package com.paper.DTO;

public class ConfirmWorkInfo {
    private int record_id;
    private int confirmed_by;
    public int getRecord_id(){
        return record_id;
    }
    public void setRecord_id(int record_id){
        this.record_id=record_id;
    }
    public int getConfirmed_by(){
        return confirmed_by;
    }
    public void setConfirmed_by(int confirmed_by){
        this.confirmed_by=confirmed_by;
    }
}