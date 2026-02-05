import AsyncStorage from '@react-native-async-storage/async-storage'
import { useEffect, useState } from 'react'
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'


export default function Add(){
    
    const [name, setName] = useState("")
    const [price, setPrice] = useState("")
    const [allSnack, setAllSnack] = useState("")

    useEffect(() => {
        loadSnack()
    }, [allSnack])

    async function loadSnack() {
        const data = await AsyncStorage.getItem("snack")
        if(data != null)
        setAllSnack(JSON.parse(data))
    }
    async function addSnack() {
        // prepare data.
        const snack = {
            snackName : name,
            snackPrice : price 
        }
        // show snack.
        console.log(snack)

        const newSnack = [...allSnack, snack]
        // JSON.stringify turn text into string before being saved.
        await AsyncStorage.setItem("snack", JSON.stringify(newSnack))
        setName("")
        setPrice("")
    }
    return(
        <View style={myStyle.container}>
            <View style={myStyle.innerC}>
                <Text style={{fontSize:20, fontWeight:"600", color:"white"}}>เพิ่มข้อมูล {name} | {price}</Text>

                <TextInput style={myStyle.in} value={name} onChangeText={setName}/>

                <TextInput style={myStyle.in} value={price} onChangeText={setPrice}/> 

                <TouchableOpacity onPress={addSnack} style={myStyle.button}>
                    <Text style={{color:"white",fontWeight:"600"}}>บันทึก</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const myStyle = StyleSheet.create({
    in:{
        width:"80%",
        borderWidth:3,
        borderColor:"white",
        borderRadius:4,
        marginTop:20,
        color:"white"
    },
    container:{
        backgroundColor:'black',
        height:"100%",
        alignItems:"center"
    },
    innerC:{
        backgroundColor:'#1F1F1F',
        alignItems:'center',
        width:'70%',
        padding:5,
        marginTop:200,
        borderColor:"white",
        borderWidth:3
    },
    button:{
        borderWidth:3,
        borderColor:"white",
        borderRadius:5,
        padding:7,
        paddingLeft:20,
        paddingRight:20,
        marginTop:10
    }
})