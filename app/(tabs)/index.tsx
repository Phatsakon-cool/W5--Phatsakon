import AsyncStorage from '@react-native-async-storage/async-storage'
import { useEffect, useState} from 'react'
import {View, Text, FlatList, TouchableOpacity, StyleSheet} from 'react-native'

type Snack = {
    snackName: string,
    snackPrice: string
}
export default function Home(){
    
    const [allSnack, setAllSnack] = useState<Snack[]>([])
    
    useEffect(() => {
            loadSnack()
    }, [allSnack])

    async function loadSnack() {
        const data = await AsyncStorage.getItem("snack")
        if(data != null)
        setAllSnack(JSON.parse(data))
    }

    async function removeSnack(index : number) {
        const newSnack = allSnack.filter((_, i) => i != index)
        setAllSnack(newSnack)
        await AsyncStorage.setItem("snack", JSON.stringify(newSnack))
    }
    return(
        <View style={Style.container}>
            <View style={Style.Top}>
                <Text style={{fontWeight:"600",fontSize:20, marginLeft:150}}>หน้าแรก</Text>
            </View>

                <FlatList 
                    data={allSnack}
                    keyExtractor={(_, i) => i.toString()}
                    renderItem={({ item, index }) => (
                        <View style={Style.Box}>
                            <Text style={Style.Text}>ชื่อ : {item.snackName.toString()}</Text>
                            <Text style={Style.Text}>ราคา : {item.snackPrice.toString()}</Text>
                            <TouchableOpacity onPress={() => removeSnack(index)} style={Style.delBut}>
                                <Text style={{paddingLeft:13}}>ลบ</Text>
                            </TouchableOpacity>
                            <Text style={Style.Text}>-----------------</Text>
                        </View>
                    )}
                />
        </View>
    )
}
const Style = StyleSheet.create({
    container:{
        backgroundColor:'lightblue',
        height:"100%"
    },
    Top:{
        backgroundColor:"white",
        borderRadius:5,
        padding:20,
        borderColor:"black",
        borderWidth:1
    },
    Box:{
        backgroundColor:"white",
        borderRadius:5,
        padding:20,
        marginTop:5,
        borderColor:"black",
        borderWidth:1
    },
    Text:{
        fontSize:16,
        fontWeight:"500",
        paddingTop:5
    },
    delBut:{
        backgroundColor:"red",
        borderWidth:2,
        borderColor:"black",
        width:50,
        marginTop:10
        
    }
})