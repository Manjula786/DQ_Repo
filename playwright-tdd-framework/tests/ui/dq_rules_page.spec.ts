import {test} from '@playwright/test';
import {DQPageSteps} from '../../page-objects/page-steps/Dq_Steps.ts';
import {LoginPageSteps} from '../../page-objects/page-steps/login-page-steps.ts';
import config from '../../config/config.json' with {type: 'json'};
import { Wait_Times, WebCommons } from '../../commons/ui/web-commons.ts';


let dqpage:DQPageSteps;
let loginpage:LoginPageSteps;
test("Navigateto_DQ_Page",async ({page}) => {
dqpage=new DQPageSteps(page);
loginpage=new LoginPageSteps(page);
let rulename:string="Auto_Table_NullDataDensity";
let web=new WebCommons(page);
web.setResolution(1920,1080);

await loginpage.launchApplication();
await loginpage.enterCredentials(config.app.username,config.app.password);
await loginpage.clickLoginButton();
await dqpage.NavigateToDQmenu();
await dqpage.ClickonDQRulesOption();
await dqpage.ClickonAddRuleButton();
await dqpage.Clickon_ObjectTypeDropDown();
await dqpage.Clickon_TableObjectType();
await dqpage.Clickon_ClickOnFunction_DropDown();
await dqpage.SelectNullDataDensity();
await dqpage.Enter_Success_Critiria(10);
await dqpage.Enter_WarnCritiria(5);
await dqpage.Add_AssociatedObjects_Button();
await dqpage.SelectFirstObject();
await dqpage.Clickon_Save_Addbutton();
await dqpage.Enter_Rule_Name(rulename);
await dqpage.Enter_Rule_Purpose(rulename);
await dqpage.Send_AlertOn_Failure_Toggle();
await dqpage.ClickOn_AddRule();

});
