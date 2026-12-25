using Microsoft.Web.WebView2.WinForms;
using Microsoft.Web.WebView2.Core;
[System.Runtime.Versioning.SupportedOSPlatform("windows")]
static class Program {
 [STAThread] static void Main() {
 ApplicationConfiguration.Initialize();
 var form = new Form { Text = "BAŞKAN – RISE OF NATIONS", Width = 1440, Height = 900, MinimumSize = new Size(900,600) };
 var web = new WebView2 { Dock = DockStyle.Fill };
 form.Controls.Add(web);
 form.Shown += async (_,_) => {
 try {
 var data = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"BASKAN","WebView");
 var env = await CoreWebView2Environment.CreateAsync(null,data,new CoreWebView2EnvironmentOptions("--use-angle=d3d11"));
 await web.EnsureCoreWebView2Async(env);
 web.CoreWebView2.SetVirtualHostNameToFolderMapping("baskan.local",Path.Combine(AppContext.BaseDirectory,"game"),CoreWebView2HostResourceAccessKind.DenyCors);
 web.CoreWebView2.NavigationStarting += (_,e) => { if (!Uri.TryCreate(e.Uri,UriKind.Absolute,out var uri) || uri.Scheme!="https" || uri.Host!="baskan.local") e.Cancel=true; };
 web.CoreWebView2.NewWindowRequested += (_,e) => e.Handled=true;
 web.Source = new Uri("https://baskan.local/index.html");
 } catch(Exception ex) { MessageBox.Show(ex.Message,"BAŞKAN"); }
 };
 Application.Run(form);
 }
}