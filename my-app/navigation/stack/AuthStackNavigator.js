import { createNativeStackNavigator } from "@react-navigation/native-stack"
import SigninScreen from "../../screens/auth/Signin";
import SignupScreen from "../../screens/auth/Signup";
import OnboardingScreen from "../../screens/auth/OnboardingScreen";

const Stack = createNativeStackNavigator();

export default function AuthStackNavigator(){
    return <Stack.Navigator screenOptions={{headerShown:false}} >
        <Stack.Screen name="Onboarding" component={OnboardingScreen}/>
        <Stack.Screen name="SignIn" component={SigninScreen}/>
        <Stack.Screen name="SignUp" component={SignupScreen}/>
    </Stack.Navigator>
}