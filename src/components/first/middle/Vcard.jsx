import React from 'react'

const Vcard = (props) => {
  return (
    <div id='vcc'>
    <div id='vcf'>
<div id='vcfimg'>
  <img src={props.img} alt="" />
</div>
<div id="vcfc">
  <span>{props.per}</span><br />
  <span id='vcfc2'>{props.ac}</span>
</div>
<div id="vcfpb">
  
<div id='progbar' style={{background:props.bg ,width:props.per}}></div>
</div>

    </div></div>
    
  )
}

export default Vcard