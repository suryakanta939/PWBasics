package scripts.Appium3X;

import java.net.MalformedURLException;
import java.net.URI;
import java.net.URISyntaxException;

import io.appium.java_client.android.AndroidDriver;
import io.appium.java_client.android.options.UiAutomator2Options;
import io.appium.java_client.ios.IOSDriver;
import io.appium.java_client.ios.options.XCUITestOptions;

public class AndroidLaunch2 {

	public static void main(String[] args) throws Exception, URISyntaxException {
		// TODO Auto-generated method stub

		UiAutomator2Options options = new UiAutomator2Options()
			    .setApp("/Users/lucky/Downloads/app/Android/Android.SauceLabs.Mobile.Sample.app.2.7.1.apk")
			    .setAppActivity("com.swaglabsmobileapp.MainActivity");
		options.setCapability("noReset", true);
			AndroidDriver driver = new AndroidDriver(
			    // The default URL in Appium 1 is http://127.0.0.1:4723/wd/hub
			    new URI("http://127.0.0.1:4723").toURL(), options
			);
			
			System.out.println("app launched successfully");
			
				Thread.sleep(6700);
			    driver.quit();
			
			
	}

}
