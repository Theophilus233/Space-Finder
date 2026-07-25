import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import {  MessageStackNavigator, ProfileStackNavigator, OrderStackNavigator, HomeStackNavigator } from "../stack";
import { CalendarCheck, Home, MessageSquare, Search, UserCircle } from "lucide-react-native";
import ExploreStackNavigator from "../stack/ExploreStackNavigator";


const Tabs = createBottomTabNavigator();



const TabIcons = {
    "Explore": Search,
     "Orders": CalendarCheck,
     "Messages": MessageSquare,
     "Profile": UserCircle,
}

export default function HomeTabsNavigator(){
    return <Tabs.Navigator screenOptions={({route})=>({
        tabBarIcon: ({focused, size, color})=>{
            const Icon = TabIcons[route.name];
         return <Icon color={focused ? "#efee23": '#444'} strokeWidth={focused ? 2.4:1.8}/>
        }

    })}>
        <Tabs.Screen name="Explore" component={ExploreStackNavigator}/>
        <Tabs.Screen name="Orders" component={OrderStackNavigator}/>
        <Tabs.Screen name="Messages" component={MessageStackNavigator}/>
        <Tabs.Screen name="Profile" component={ProfileStackNavigator}/>
    </Tabs.Navigator>
}