import React from  'react';

const Hello = () => {
    // return (
    //     <div className=''dummyClass>
    //         <h1>Hello Rajdev</h1>
    //     </div>
    // )
return React.createElement(
    'div',
    {id: 'hello', className: 'dummyClass'},

     React.createElement('div', null, 'Hello Rajdev')
   )
}
export default Hello;