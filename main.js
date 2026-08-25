const student = {    
    name: 'Ronaldo',
    age: 20,
    score: 65,


    greet(){
        console.log('Привет! Меня зовут ${this.name}')
        
    },


    getResult(){
        return this.score >= 60
        ?'Экзамен сдан'
        :'Экзамен не сдан'
    }
}

function checkStudent(student, callback){

    return callback(student)
}

const checkAge = (student)=> {
    return student.age >= 18
    ?'Совершеннолетний'
    :'Несовршеннолетний'
}

for (let i = 0; i<= 10; i ++){
    console.log(i);
    
}
console.log('Возраст:', checkStudent(student, checkAge))






student.greet()
console.log('Результат:', student.getResult())
