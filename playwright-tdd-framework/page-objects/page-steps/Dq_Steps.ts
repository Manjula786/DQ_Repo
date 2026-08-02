import { Page } from "@playwright/test";
import loginPage from '../page-elements/login-page-elements.json' with{type: 'json'};
import { WebCommons } from "../../commons/ui/web-commons.js";
import config from '../../config/config.json' with {type: 'json'};
import Dqpage from '../page-elements/dq_page_elements.json' with{type: 'json'};







export class DQPageSteps {
    page: Page
    web: WebCommons
    constructor(page: Page) {
        this.page = page;
        this.web = new WebCommons(page); }

async NavigateToDQmenu() {
         await this.web.clickElement(Dqpage.DQrulesmenu);
};
async ClickonDQRulesOption() {
await this.web.clickElement(Dqpage.DQRulesOption); }

async ClickonAddRuleButton(){
    await this.web.clickElement(Dqpage.AddDQRuleButton);}

async Clickon_ObjectTypeDropDown(){
    await this.web.clickElement(Dqpage.SelectObjectType);
}
async Clickon_TableObjectType(){
    await this.web.clickElement(Dqpage.TableObjectType);
};
async Clickon_ClickOnFunction_DropDown(){
    await this.web.clickElement(Dqpage.ClickOnFunction_DropDown);
};
async SelectNullDataDensity(){
    await this.web.clickElement(Dqpage.SelectNullDataDensity_Table_Option);
};
async Enter_Success_Critiria(success_critiria:string | number){
    await this.web.enterText(Dqpage.Enter_Success_Critiria,success_critiria);
};

async Enter_WarnCritiria(Warn_Critiria: string | number){
    await this.web.enterText(Dqpage.Enter_WarnCritiria,Warn_Critiria);
};

async Add_AssociatedObjects_Button(){
    await this.web.clickElement(Dqpage.Add_AssociatedObjects_Button);
};

async SelectFirstObject(){
    await this.web.clickElement(Dqpage.SelectFirstObject);
};
async Clickon_Save_Addbutton(){
    await this.web.clickElement(Dqpage.Clickon_Save_Addbutton);
};


async Enter_Rule_Name(rulename:string){
    await this.web.enterText(Dqpage.AddRuleName,rulename);
};

async Enter_Rule_Purpose(rulePurpose:string){
    await this.web.enterText(Dqpage.Enter_Rule_Purpose,rulePurpose);
};
async Send_AlertOn_Failure_Toggle(){
    await this.web.clickElement(Dqpage.Send_AlertOn_Failure_Toggle);
};
async Send_AlertOn_Execution_Failure_Toggle(){
    await this.web.clickElement(Dqpage.Send_AlertOn_Execution_Failure_Toggle);
};
async Create_ServiceRequestON_Failure_Toggle(){
    await this.web.clickElement(Dqpage.Create_ServiceRequestON_Failure_Toggle);
};
async Apply_CautionTo_DownStream_Toggle(){
    await this.web.clickElement(Dqpage.Apply_CautionTo_DownStream_Toggle);
};
async ClickOn_AddRule(){
    await this.web.clickElement(Dqpage.ClickOn_AddRule);
};


async Click_On_RuleSerchIcon(){
    await this.web.clickElement(Dqpage.Click_On_RuleSerchIcon);
};

async Enter_RuleName_To_Search(){
    await this.web.clickElement(Dqpage.Enter_RuleName_To_Search);
};

async Verify_Dq_Rule_Is_Existed(rulename:string,){
    let rule:any=await this.web.getText(Dqpage.First_DQRule);
    await this.web.compareValues(rulename,rule);
};




}




