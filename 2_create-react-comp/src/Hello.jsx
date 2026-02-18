function Hello(){

    var myName = 'Ashutosh';
    let MessageNo = 456;
    let fullName = () => {
        return 'Ashutosh Kumar'
    }



    return <h3>
        Message Number : {MessageNo}, I am your master {myName}.
        Hello {fullName()}.
    </h3>
}

export default Hello;