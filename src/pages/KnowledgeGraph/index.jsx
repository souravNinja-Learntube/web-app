import React, { useCallback, useEffect, useRef, useState } from "react";
import ForceGraph2D from "react-force-graph-2d";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopy } from "@fortawesome/free-regular-svg-icons";
import {
  faArrowLeft,
  faCheck,
  faClose,
  faFilter,
  faGear,
  faSearch,
  faSliders,
} from "@fortawesome/free-solid-svg-icons";
import { IKImage } from "imagekitio-react";
import { Switch } from "@headlessui/react";
import { getAllCourses } from "../../redux/actions/courses";
import { useDispatch, useSelector } from "react-redux";
import useWindowSize from "../../hooks/useWindowSize";
import Progressbar from "../../components/Progressbar";
import { changeFocusNodes, getAllKGCourses, getCourseGraph, getFocusNodes, getKnowledgeGraph, getNodeCertificate, getNodeCertificateDetails, getSearchNodeData, getSearchNodes } from "../../redux/actions/knowledgeGraph";
import { fetchUnqiueUserUUID, fetchUserUUID } from "../../redux/actions/personaliseCourse";
import { downloadCertificate, getLinkFromBuffer } from "../../utils/generateCertificate";
import { useSearchParams } from "react-router-dom";
import { FidgetSpinner } from "react-loader-spinner";
import { useDebounce } from "../../hooks/useDebounce";
import './index.css'
import { axiosNoAuth } from "../../config/axiosInstances";
import { API_XANO_BASE_URL } from "../../config/api_config";
import { Api_url } from "../../common/api_url";

let visibleArray = {};
let visibleSettingsArray = {};
let visibleLink = {};
let visibleSettingsLink = {};
let expandedNode={};
let enrolledSkillsMap={};
let focusedNodesMap = {};
let filterCourses = {};
const KnowlegeGraph = () => {
  const [allCourses, setAllCourses] = useState([]);
  const [defaultNodeData , setDefaultNodeData] = useState([]);
  const [defaultLinkData , setDefaultLinkData] = useState([]);
  const user_id = useSelector((store)=> store?.profileDetails?.id);
  const [nodeData , setNodeData] = useState([]);
  const [linkData , setLinkData] = useState([]);
  const [enrolledSkillsData , setEnrolledSkillsData] = useState([]);
  const [graphData , setGraphData] = useState({nodes : [] , links : []});
  // const [visibleArray , setVisibleArray] = useState({});
  const [selectedNode, setSelectedNode] = useState({ id: -1 });
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsToggle, setSettingsToggle] = useState(false);
  const [focusModeToggle,  setFocusModeToggle] = useState(false);
  const [selectedCourse , setSelectedCourse] = useState({id : -1});
  const [filter, setFilter] = useState({});
  const [focusModeDrawer, setFocusDrawer] = useState(false);
  const [isFocusMode, setIsFocusMode] = useState(true);
  const [filterData , setFilterData] = useState([]);
  const [progressOfNode , setProgressOfNodes] = useState({completed_nodes: 0 , total_nodes: 1})
  const [selectedNodeDetails , setSelectedNodeDetails ] = useState({node_name : ''});
  const [nodeCertificate , setNodeCertificate] = useState('');
  const [focusedNodes , setFocusedNodes] = useState({is_active: false , selected_nodes : []});
  const [userInfo , setUserInfo] = useState({});
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchExpanded , setSearchExpanded] = useState(false);
  const [searchString, setSearchString] = useState("");
  const [dropdownResults , setDropdownResult] = useState([]);

  const { width } = useWindowSize();
  const dispatch = useDispatch();
  const fgRef = useRef();
  //console.log('data', data);
  useEffect(async () => {


    dispatch(
      getAllKGCourses(searchParams.get("auth_token") , (res) => {
        setAllCourses(res);
      })
    );
      
    
    dispatch(
      getKnowledgeGraph(searchParams.get("auth_token"), (successObJ)=>{
        console.log('length' , successObJ?.nodes?.length)
        setGraphData((prev)=> ({...prev , nodes: successObJ?.nodes?.filter((item)=> item?.type === 'Course') , links : []}))
        for(let i=0;i<successObJ.nodes.length;i++){
          if(successObJ.nodes[i].type === 'Course')
          visibleArray[successObJ.nodes[i].id ] = true;
          visibleSettingsArray[successObJ.nodes[i].id ] = true;
          //visibleSettingsArray[successObJ.nodes[i].id ] = true;
        }
        setNodeData(successObJ?.nodes);
        setLinkData(successObJ?.links);
        setDefaultNodeData(successObJ?.nodes);
        setDefaultLinkData(successObJ?.links);
        fgRef.current.zoom(2, 3000);
      }, (errorObj)=> {})
    )

    dispatch(getFocusNodes(searchParams.get("auth_token"),(successObj)=>{
      
      if(successObj?.data){
        setFocusedNodes((prev)=>({...prev , is_active : successObj?.data?.is_active , selected_nodes : successObj?.data?.selected_nodes ? successObj?.data?.selected_nodes : []}))
        for(let i=0;i<successObj?.data?.selected_nodes?.length ;i++){
          console.log('hello')
          focusedNodesMap[parseInt(successObj?.data?.selected_nodes?.[i]?.node_id)]= true;
        }
        if(successObj?.data?.is_active === true)
        setFocusModeToggle(true);
        else
        setFocusModeToggle(false);
      }
    }, (errObj)=>{}))

    const response = await axiosNoAuth.get(API_XANO_BASE_URL + Api_url.GetProfileDetails, {
      headers: {
          Authorization: `Bearer ${searchParams.get("auth_token")}`
      }
    
      
  })

  setUserInfo(response.data);

  }, []);
  //console.log('test2', defaultNodeData);
  function helper(nodeId){
    for(let i=0;i<linkData?.length ;i++){
      if(linkData[i]?.source?.id === nodeId){
        if(visibleLink[linkData[i]?.source?.id ]){
        visibleLink[linkData[i]?.source?.id ][linkData[i]?.target?.id] = false;
        if(!visibleSettingsLink[linkData[i]?.source?.id]){
          visibleSettingsLink[linkData[i]?.source?.id]= {};
        }
        visibleSettingsLink[linkData[i]?.source?.id][linkData[i]?.target?.id] = false;
        }
        visibleArray[linkData[i]?.target?.id]= false;
        visibleSettingsArray[linkData[i]?.target?.id] = false;
        expandedNode[linkData[i]?.target?.id] = false;
        helper(linkData[i]?.target?.id);
      }
    }
    expandedNode[nodeId] = false;
  }

  //console.log('test' ,visibleArray)
  //console.log('settingsrun2', enrolledSkillsMap)
  let intervalFunction;
  let count = 0;
  let firstClick = true;
  const handleClick = (node) => {
    count++;
    
    if(count === 1){
      intervalFunction = setInterval(()=>{
       
        if(count === 2){
          console.log('double-tap')
          clearInterval(intervalFunction);
          setSelectedNode((prev) => ({ ...prev, id: node.id }));
          setSelectedNodeDetails(node);
          setFocusDrawer(true);
          setSettingsOpen(false);
          if(node?.type === "Course"){
            dispatch(getCourseGraph(node?.id,searchParams.get("auth_token"), (successObJ)=> {

              let tempEnrolledSkillsMap = [];
              for(let i=0;i<successObJ?.enrolled_skill?.length;i++)
              tempEnrolledSkillsMap[successObJ?.enrolled_skill?.[i]?.id]= successObJ?.enrolled_skill?.[i];

              let c_nodes = 0;
              let t_nodes = 0;
              for(let i=0;i<successObJ?.links?.length;i++){
                console.log('focuss',successObJ?.links?.[i]?.source , node?.id )
                if(successObJ?.links?.[i]?.source === node?.id){
                  
                  if(tempEnrolledSkillsMap[successObJ?.links?.[i]?.target] && tempEnrolledSkillsMap[successObJ?.links?.[i]?.target]?.status ==='completed'){
                    c_nodes++;
                  }
                  console.log('focuss')
                  t_nodes++;
                }
              }
              setNodeCertificate("");
              dispatch(getNodeCertificate(node?.id , node?.name ,'mskill', 'image' , searchParams.get("auth_token"),(res) => {      
                  let linkPromise = getLinkFromBuffer(res);
                  linkPromise.then((link)=> {
                    setNodeCertificate(link);
                })}, (errorObj)=>{}))     
              setProgressOfNodes({completed_nodes : c_nodes, total_nodes : t_nodes});

            }))
          }
          else{
            let c_nodes = 0;
            let t_nodes = 0;
            for(let i=0;i<linkData?.length;i++){
              if(linkData[i]?.source?.id === node?.id){
                if(enrolledSkillsMap[linkData[i]?.target?.id] && enrolledSkillsMap[linkData[i]?.target?.id]?.status ==='completed'){
                  t_nodes++;
                  c_nodes++;
                }
                else{
                  t_nodes++;
                }
              }
            }
            setNodeCertificate("");
            dispatch(getNodeCertificate(node?.id , node?.name ,'mskill', 'image' , searchParams.get("auth_token"),(res) => {      
                let linkPromise = getLinkFromBuffer(res);
                linkPromise.then((link)=> {
                  setNodeCertificate(link);
              })}, (errorObj)=>{}))     
            setProgressOfNodes({completed_nodes : c_nodes, total_nodes : t_nodes});
            count=0;
          }
        }
        else{
          console.log('single-tap')
          clearInterval(intervalFunction);
          count=0;
          console.log(node);
          setSelectedNode((prev) => ({ ...prev, id: node.id }));
          setSelectedNodeDetails(node);
         // console.log('test' , expandedNode[node?.id])
          if(expandedNode[node?.id]=== true){
            //console.log('gg');
            if(node?.type === 'course'){
              
              visibleArray = {};
              visibleLink = {};
              visibleSettingsArray={};
              visibleSettingsLink={};
              expandedNode={};
              let flag = false;
              for(let i=0;i<defaultNodeData?.length;i++){
                //console.log('inside', defaultNodeData[i]);
                if(defaultNodeData[i].type === 'Course' && defaultNodeData?.[i]?.is_filter){
                  flag = true;
                visibleArray[defaultNodeData[i].id ] = true;
                visibleSettingsArray[defaultNodeData[i].id] = true;
                }
              }
              if(flag === false){
                for(let i=0;i<defaultNodeData?.length;i++){
                  //console.log('inside', defaultNodeData[i]);
                  if(defaultNodeData[i].type === 'Course'){
                  visibleArray[defaultNodeData[i].id ] = true;
                  visibleSettingsArray[defaultNodeData[i].id] = true;
                  }
                }
              }
              setGraphData((prev)=> ({...prev , nodes: defaultNodeData , links : []}));
              // fgRef.current.zoom(1, 3000);
    // fgRef.current.centerAt(node.x, node.y);
            }
            else{
              console.log('help');
            helper(node?.id);
    
            }
            // for(let i=0;i<linkData.length;i++){
            //   //console.log('running' , linkData[i].source , node.id);
            //   if(linkData[i].source?.id === node.id){
            //     //console.log('running1' , linkData[i]?.source?.id , node.id);
            //     visibleArray[linkData[i]?.target?.id] = false;
            //     if(!visibleLink[linkData[i]?.source?.id]){
            //       visibleLink[linkData[i]?.source?.id] = {};
            //     }
            //     visibleLink[linkData[i].source?.id][linkData[i].target?.id] = false;
                
            //   }
            // }
          }
          else{
            expandedNode[node?.id] = true;
    
            if(node?.type === 'Course'){
              dispatch(getCourseGraph(node?.id,searchParams.get("auth_token"), (successObJ)=> {
                //console.log('result'successObJ);
                
                setNodeData(successObJ?.nodes);
                setLinkData(successObJ?.links);
                setEnrolledSkillsData(successObJ?.enrolled_skill);
                setSelectedCourse((prev)=> ({...prev , id : node?.id}));
                visibleSettingsArray={};
                visibleSettingsArray[node?.id]= true;
                for(let i=0;i<successObJ?.enrolled_skill?.length ;i++){
                  enrolledSkillsMap[successObJ?.enrolled_skill?.[i]?.id] = successObJ?.enrolled_skill?.[i];
                }
                for(let i=0;i<successObJ?.links?.length;i++){
                  //console.log('running' , linkData[i].source , node.id);
                  if(successObJ?.links[i]?.source === node?.id){
                  // console.log('running' , linkData[i].source , node.id);
                    visibleArray[successObJ?.links[i]?.target] = true;
                    if(!visibleLink[successObJ?.links?.[i]?.source]){
                      visibleLink[successObJ?.links?.[i]?.source] = {};
                    }
                    visibleLink[successObJ?.links?.[i]?.source][successObJ?.links?.[i]?.target] = true;
                    
                    if(enrolledSkillsMap[successObJ?.links[i]?.target] && enrolledSkillsMap[successObJ?.links[i]?.target]?.status !== "not-started"){
                      console.log('settingsrun', enrolledSkillsMap[successObJ?.links[i]?.target])
                      visibleSettingsArray[successObJ?.links[i]?.target] = true;
                      if(!visibleSettingsLink[successObJ?.links?.[i]?.source]){
                        visibleSettingsLink[successObJ?.links?.[i]?.source] = {};
                      }
                      visibleSettingsLink[successObJ?.links?.[i]?.source][successObJ?.links?.[i]?.target] = true;
                      
                      }
                  }
                }
                setGraphData((prev)=> ({...prev , nodes : successObJ?.nodes , links : successObJ?.links}));
              } ,( errorObj)=>{}))
              fgRef.current.zoom(0.5, 3000);
              fgRef.current.centerAt(node.x, node.y);

            }
            else{
              //console.log('heelp', link);
              
            for(let i=0;i<linkData.length;i++){
              //console.log('running' , linkData[i].source , node.id);
              if(linkData[i].source?.id === node.id){
                //console.log('running' , linkData[i]?.source?.id , node.id);
                visibleArray[linkData[i]?.target?.id] = true;
                if(!visibleLink[linkData[i]?.source?.id]){
                  visibleLink[linkData[i]?.source?.id] = {};
                }
                visibleLink[linkData[i].source?.id][linkData[i].target?.id] = true;

                if(enrolledSkillsMap[linkData[i]?.target?.id] && enrolledSkillsMap[linkData[i]?.target?.id]?.status !== "not-started"){
                  visibleSettingsArray[linkData[i]?.target?.id] = true;
                  if(!visibleSettingsLink[linkData[i]?.source?.id]){
                    visibleSettingsLink[linkData[i]?.source?.id] = {};
                  }
                  visibleSettingsLink[linkData[i].source?.id][linkData[i].target?.id] = true;
                }
                
              }
            }
            fgRef.current.zoom(1.5, 3000);
            fgRef.current.centerAt(node.x, node.y);
          }
 
        }
    // fgRef.current.zoom(3, 3000);
    // fgRef.current.centerAt(node.x, node.y);
        }
      },300)
    }
    
    //console.log(node);
    
  };
  function linkedInAuth(e){
    dispatch(getNodeCertificateDetails(selectedNode?.id,searchParams.get("auth_token"),(data)=> {
      console.log(data);
      const dateObj = new Date(data?.created_at);
      const month = dateObj.getMonth() + 1;
      const year = dateObj.getFullYear();
      window.open(`https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=${data?.certificate_name}&organizationId=13328177&issueYear=${year}&issueMonth=${month}&certId=${data?.unique_certificate_id}&certUrl=https://learntube.ai/share-certificate/kg/${data?.unique_certificate_id}`,'_blank')
    } , (errorObj)=> {}))
  }
  const debouncedSearchValue = useDebounce(searchString, 500)

  useEffect(()=>{
    if (debouncedSearchValue){
    dispatch(getSearchNodes(debouncedSearchValue, 1, (res)=>{
        setDropdownResult(res?.items);
    }))}
    else{
      setDropdownResult([]);
    }
},[debouncedSearchValue])

function nodeGraphUpdate(node,callback){
  console.log('run', node);
  dispatch(getSearchNodeData(searchParams.get("auth_token") ,node?.node_id, (successObJ)=>{
    callback();
    setNodeData(successObJ?.result?.nodes);
  setLinkData(successObJ?.result?.links);
  setEnrolledSkillsData(successObJ?.enrolled_skill);
 // setSelectedCourse((prev)=> ({...prev , id : node?.id}));
   
  visibleArray = {};
  visibleLink = {};
  visibleSettingsArray={};
  visibleSettingsLink={};
  expandedNode={};
  enrolledSkillsMap={};
  visibleSettingsArray[node?.node_id]= true;
  visibleArray[node?.node_id] = true;
  console.log('node', node);
  for(let i=0;i<successObJ?.enrolled_skill?.length ;i++){
    enrolledSkillsMap[successObJ?.enrolled_skill?.[i]?.id] = successObJ?.enrolled_skill?.[i];
  }
  for(let i=0;i<successObJ?.result?.links?.length;i++){
    //console.log('running' , linkData[i].source , node.node_id);
    if(successObJ?.result?.links[i]?.source === node?.node_id){
    console.log('running' , linkData[i].source , node.node_id);
      visibleArray[successObJ?.result?.links[i]?.target] = true;
      if(!visibleLink[successObJ?.result?.links?.[i]?.source]){
        visibleLink[successObJ?.result?.links?.[i]?.source] = {};
      }
      visibleLink[successObJ?.result?.links?.[i]?.source][successObJ?.result?.links?.[i]?.target] = true;
      
      if(enrolledSkillsMap[successObJ?.result?.links[i]?.target] && enrolledSkillsMap[successObJ?.result?.links[i]?.target]?.status !== "not-started"){
        console.log('settingsrun', enrolledSkillsMap[successObJ?.result?.links[i]?.target])
        visibleSettingsArray[successObJ?.result?.links[i]?.target] = true;
        if(!visibleSettingsLink[successObJ?.result?.links?.[i]?.source]){
          visibleSettingsLink[successObJ?.result?.links?.[i]?.source] = {};
        }
        visibleSettingsLink[successObJ?.result?.links?.[i]?.source][successObJ?.result?.links?.[i]?.target] = true;
        
        }
    }
  }
  setGraphData((prev)=> ({...prev , nodes : successObJ?.result?.nodes , links : successObJ?.result?.links}));

  } , (errorObj)=>{}))
  
}

  console.log('settings' , defaultNodeData);
  return (
    <div className={`relative w-full bg-[#083D5A]`}>
      
      {!searchExpanded ? <div className=" sticky  top-0 z-[99999] flex h-[54px] w-full items-center justify-between bg-[#1A628A] p-2">
        <div className="flex w-[32%] items-center justify-between p-1 text-[16px] text-white">
          <div>Skills Graph</div>
        </div>
        <div className="flex w-[15%] items-center justify-between p-1 text-[16px] text-white ">
          <FontAwesomeIcon icon={faSearch} className="cursor-pointer" onClick={(e)=> setSearchExpanded(true)}/>
          <FontAwesomeIcon
            icon={faSliders}
            className="cursor-pointer"
            onClick={(e) => setSettingsOpen(!settingsOpen)}
          />
        </div>
        
      </div> :<div className="w-full flex flex-col"><div className=" sticky  top-0 z-[99999] flex h-[54px] w-full items-center justify-start bg-[#1A628A] py-2 px-3 text-white">
             <FontAwesomeIcon icon={faSearch} size="lg" className="cursor-pointer mr-2" onClick={(e)=> {setSearchExpanded(false); 
             setSearchString("")} }/>
            <input
              type="text"
              style={{ color: 'white'}}
              autoFocus
              className="placeholder-style flex-auto lg:w-64 sm:w-42 lg:pl-4 h-10 bg-[#1A628A] border-[#1A628A]  border-1 focus:border-0 focus:outline-none focus:ring-transparent"
              value={searchString}
              // onKeyPress={handleSearch}
              onChange={(e) => setSearchString(e.target.value)}
              // onFocus={(e) => setInputFocus(true)}
              // onBlur={(e) => {
              //     setTimeout(() => {
              //         setInputFocus(false)
              //     }, 650);
              // }}
              placeholder="Search for something">
          </input>
          <FontAwesomeIcon icon={faClose} onClick={(e)=>{setSearchExpanded(false); 
             setSearchString("")} }/>
          </div>
          {dropdownResults && dropdownResults?.length > 0 && <div className="sticky  top-10 z-[99999]">{dropdownResults?.map((item, index)=>
          <li className='flex gap-2 justify-start items-center rounded p-2 text-white cursor-pointer bg-[#1A628A]  md:hover:bg-teal-600 md:hover:text-white md:hover:font-bold' onClick={(e)=> nodeGraphUpdate(item , ()=> {setDropdownResult([]); setSearchExpanded(false); 
            setSearchString("")})}>
            <span className='text-sm md:text-sm'>{item["node_name"]}</span>
            <span className=" text-xs rounded-full border-2 border-orange-500 md:hover:text-white font-bold p-1 text-center">{item["node_type"]}</span>
        </li> )}</div> }
          </div>}
      <ForceGraph2D
        graphData={graphData}
        nodeAutoColorBy={"type"}
        nodeLabel={"name"}
        ref={fgRef}
        nodeCanvasObjectMode={() => "after"}
        onNodeClick={handleClick}
        // nodeCanvasObject={(node,ctx,globalScale)=> {
        //   const label = node.name;
        //   const fontSize = 14 / (globalScale * 1.2);
        //   ctx.font = `${fontSize}px Sans-Serif`;
        //   ctx.textBaseline = "middle";
        //   ctx.fill();
        //       ctx.fillStyle = "white";
        //       ctx.fillText(label, node.x, node.y + 20);
        // }}
        nodeCanvasObject={(node, ctx, globalScale) => {
         
          const fontSize = 14 / (globalScale * 1.2);
          ctx.font = `${fontSize}px Sans-Serif`;
          ctx.textBaseline = "middle";
          const label = node.name;
          if(node.type === 'course' || node.node_type === 'course'){
            if (selectedNode?.id === node.id) {
              ctx.fillStyle = "#FFFF00"; // Yellow color
              ctx.beginPath();
              ctx.arc(node.x, node.y, 14, 0, Math.PI * 2); // Outer circle
              ctx.closePath();
              ctx.fill();
            }

            // Draw the inner purple circle
            ctx.fillStyle = "#F08080"; // Purple color
            ctx.beginPath();
            ctx.arc(node.x, node.y, 12, 0, Math.PI * 2);
            ctx.closePath();
            ctx.fill();

            // Draw the label
            ctx.fillStyle = "white";
            ctx.fillText(label, node.x, node.y + 30);
          }
          else if (node.type == "skill" || node.node_type === 'skill') {
            //node.color;
            if (selectedNode?.id === node.id) {
              ctx.fillStyle = "#FFFF00"; // Yellow color
              ctx.beginPath();
              ctx.arc(node.x, node.y, 12, 0, Math.PI * 2); // Outer circle
              ctx.closePath();
              ctx.fill();
            }

            // Draw the inner purple circle
            ctx.fillStyle = "#FFD700"; // Purple color
            ctx.beginPath();
            ctx.arc(node.x, node.y, 10, 0, Math.PI * 2);
            ctx.closePath();
            ctx.fill();

            // Draw the label
            ctx.fillStyle = "white";
            ctx.fillText(label, node.x, node.y + 30);
          } else if (node.type === "topic" || node.node_type === 'topic') {
            if (selectedNode?.id === node.id) {
              ctx.fillStyle = "#FFFF00"; // Yellow color
              ctx.beginPath();
              ctx.arc(node.x, node.y, 10, 0, Math.PI * 2); // Outer circle
              ctx.closePath();
              ctx.fill();
            }

            ctx.fillStyle = `#00CED1`;
            ctx.beginPath();
            ctx.arc(node.x, node.y, 8, 0, Math.PI * 2);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = "white";
            ctx.fillText(label, node.x, node.y + 20);
          } else if (node.type === "subTopic" || node.node_type === 'subTopic') {
            if (selectedNode?.id === node.id) {
              ctx.fillStyle = "#FFFF00"; // Yellow color
              ctx.beginPath();
              ctx.arc(node.x, node.y, 8, 0, Math.PI * 2); // Outer circle
              ctx.closePath();
              ctx.fill();
            }

            ctx.fillStyle = `#BA55D3`;
            ctx.beginPath();
            ctx.arc(node.x, node.y, 6, 0, Math.PI * 2);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = "white";
            ctx.fillText(label, node.x, node.y + 15);
          } else if (node.type === "subSubtopic"|| node.node_type === 'subSubTopic' ) {
            if (selectedNode?.id === node.id) {
              ctx.fillStyle = "#FFFF00"; // Yellow color
              ctx.beginPath();
              ctx.arc(node.x, node.y, 6, 0, Math.PI * 2); // Outer circle
              ctx.closePath();
              ctx.fill();
            }
            ctx.fillStyle = `#90EE90`;
            ctx.beginPath();
            ctx.arc(node.x, node.y, 4, 0, Math.PI * 2);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = "white";
            ctx.fillText(label, node.x, node.y + 10);
          }
          else{
            ctx.textBaseline = "middle";
            ctx.fill();
            ctx.fillStyle = "white";
            ctx.fillText(label, node.x, node.y + 20);
          }
        }}
        cooldownTime={1000}
        autoPauseRedraw={false}
        nodeVisibility={(node) => !settingsToggle ? visibleSettingsArray[node?.id] : visibleArray[node.id]}
        //onNodeHover={(e)=> console.log('hovering')}
        linkColor={(link)=> {
          switch (enrolledSkillsMap[link?.target?.id]?.status) {
            case "in-progress":
              return "orange"
            case "completed":
              return "green";
            default:
              return "white";
          }
        }
      }
        linkWidth={"1"}
        // linkCanvasObject={createArrowLink}
        // backgroundColor={(x) => }
        // linkDirectionalArrowLength={3.5}
        // linkDirectionalArrowRelPos={1}
        linkDirectionalArrowColor={(link) => "#FFFF00"}
        //linkColor={(link) => (link.link_color ? link.link_color : "#555")}
        linkVisibility={(link) => {
        return  !settingsToggle ?  visibleSettingsLink[link.source.id]?.[link.target.id] :  visibleLink[link.source.id]?.[link.target.id];
        }}
        // onNodeDrag={(e)=> console.log('dragging')}
        // onNodeDragEnd={(e)=> console.log('endded')}
        // {...bind()}
      />
      {(settingsOpen || focusModeDrawer) && <div class="absolute inset-0 bg-black bg-opacity-50" onClick={(e)=> {if(focusModeDrawer){setFocusDrawer(false)}; if(settingsOpen){setSettingsOpen(false)}} }></div>}
      {/* {selectedNode?.id!=-1 && <div className='w-full h-20 bg-red-300 absolute bottom-0'> Hello</div>} */}
      {settingsOpen && !focusModeDrawer && (
        <div className={`sticky z-[99999] bottom-0 show-animation flex ${focusModeToggle && focusedNodes?.selected_nodes?.length > 0 ? 'h-[560px]' : 'h-[450px]'} w-full flex-col rounded-t-2xl bg-[#1A628A] py-4 px-3 text-white`}>
          <div className="text-center text-[24px] font-semibold">Settings</div>
          <div className="mt-4 flex w-full items-center justify-between rounded-2xl bg-[#02466B]  p-4">
            <div className="flex w-[65%] items-center justify-start">
              <img
                urlEndpoint="https://assets.learntube.ai/files/"
                src={
                  "https://assets.learntube.ai/files/KnowledgeGraph/Group%208990.svg?updatedAt=1692945667462"
                }
                transformation={[
                  {
                    height: "160",
                    width: "160",
                  },
                ]}
                className="mr-1"
              />
              <div className="text-[16px] ml-1">Show Unknown Skills</div>
            </div>
            <Switch
              checked={settingsToggle}
              onChange={() => {
                setSettingsToggle((prev) => !prev);
              }}
              className={`relative inline-flex h-6 w-11 items-center rounded-full ${settingsToggle? 'bg-[#2BBD13]' :'bg-[#1C638B]'}`}
            >
              <span
                className={`${
                  settingsToggle ? "translate-x-6" : "translate-x-1 bg-[#8BC1D3]"
                } inline-block h-4 w-4 transform rounded-full bg-white transition`}
              />
            </Switch>
          </div>
            {isFocusMode && (
              <div className="mt-2 flex flex-col w-full  rounded-2xl bg-[#02466B]  p-4">
                <div className="flex flex-col w-full">
                  <div className="w-full items-center flex justify-between">
                    <div className="flex w-[65%] items-center justify-start">
                      <img
                        urlEndpoint="https://assets.learntube.ai/files/"
                        src={
                          "https://assets.learntube.ai/files/KnowledgeGraph/Group%208991.svg?updatedAt=1692952575272"
                        }
                        transformation={[
                          {
                            height: "160",
                            width: "160",
                          },
                        ]}
                        className="mr-1"
                      />
                      <div className="text-[16px] ml-1">Focus Mode Enabled</div>
                    </div>
                    <Switch
                      checked={focusModeToggle}
                      onChange={() => {
                        setFocusModeToggle((prev) => !prev);
                        dispatch(changeFocusNodes(!focusedNodes?.is_active ,focusedNodes?.selected_nodes ,searchParams.get("auth_token"),(successObJ)=>{
                          if(successObJ?.data){
                            setFocusedNodes((prev)=>({...prev, is_active : successObJ?.data?.is_active , selected_nodes : successObJ?.data?.selected_nodes}))
                          }
                          else{
                            setFocusedNodes((prev)=>({...prev, is_active : false}))
                          }
                        }, (errorObj)=>{} ))
                        
                      }}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full ${focusModeToggle ? 'bg-[#2BBD13]' :'bg-[#1C638B]'}`}
                    >
                      <span
                        className={`${
                          focusModeToggle ? "translate-x-6" : "translate-x-1 bg-[#8BC1D3]"
                        } inline-block h-4 w-4 transform rounded-full  bg-white transition`}
                      />
                    </Switch>
                  </div>
                  {focusModeToggle && focusedNodes?.selected_nodes?.length > 0 && <div className="w-full flex flex-col mt-4 p-1 h-[100px] overflow-y-scroll">
                    {focusedNodes?.selected_nodes?.map((node,index)=><div className="p-1 flex justify-between items-center mt-2" >
                        <div className="text-[14px] underline w-[85%]">{node?.node_name}</div>
                        <div  className="h-4 w-4 cursor-pointer" onClick={(e)=>{
                            focusedNodesMap[parseInt(node?.node_id)] = false
                            let updatedNodes = [];
                            for(let i=0;i<focusedNodes?.selected_nodes?.length;i++){
                              if(parseInt(focusedNodes?.selected_nodes?.[i]?.node_id) !== parseInt(node?.node_id))
                              updatedNodes.push(focusedNodes?.selected_nodes?.[i]);
                            }
                            console.log('ruuning1' , updatedNodes);
                            dispatch(changeFocusNodes(focusedNodes?.is_active, updatedNodes ,searchParams.get("auth_token"), (successObj)=>{setFocusedNodes((prev)=>({...prev , selected_nodes: successObj?.data?.selected_nodes}));} , (errorObj)=>{}))
                           
                        }}>
                          <img
                            urlEndpoint="https://assets.learntube.ai/files/"
                            src="https://assets.learntube.ai/files/PRICING/cross_18.svg?updatedAt=1681540173194"
                            transformation={[
                              {
                                height: "150",
                                width: "150",
                              },
                            ]}
                            className="w-auto h-auto object-fill"
                           
                          />
                        </div>
                    </div>)}
                  </div>}
                  </div>
                </div>
            )}
          <div className="mt-4 flex w-full flex-1 flex-col ">
            <div className="flex items-center justify-between text-white">
              <div className="text-[16px]">Filter By Category</div>
              <div className="text-[14px] underline" onClick={(e)=> { 
                visibleArray = {};
                visibleLink = {};
                visibleSettingsArray={};
                visibleSettingsLink={};
                expandedNode={};
                let resetData = [];
                for(let i=0;i<defaultNodeData?.length ;i++){
                  if(defaultNodeData[i]?.type === 'Course'){
                    resetData.push({...defaultNodeData[i], is_filter: false});
                    visibleArray[defaultNodeData?.[i]?.id] = true;
                    visibleSettingsArray[defaultNodeData?.[i]?.id] = true;
                    filterCourses[defaultNodeData?.[i]?.name] = false;
                  }
                }
                setDefaultNodeData(resetData);
                setGraphData({nodes : resetData, links : []});
              }}>Reset Filter</div>
            </div>
            <div
              className={` mb-2 flex ${
                width <= 360 ?( isFocusMode ? "h-[20%]":"h-[35%]" ): (isFocusMode ? "h-[20%]": "h-[40%]")
              } mt-1 w-full  flex-col items-center overflow-y-scroll rounded-2xl bg-[#02466B]`}
            >
              {allCourses &&
                allCourses?.map((course) => (
                  <div className="flex w-full items-center justify-start  p-4 text-white">
                    <div classname={`border mr-4 bg-white ${filterCourses[course?.["course-name"]] ? 'bg-green-400' : 'bg-white'}`} onClick={(e)=> {
                        let newFilterData = [];
                        let newNodeData = []; 
                        let newCourseList = [];
                        for(let i=0;i<defaultNodeData?.length ;i++){
                          
                          if(defaultNodeData?.[i]?.type === 'Course'){
                            if(defaultNodeData?.[i]?.name === course?.["course-name"]){
                                if(defaultNodeData?.[i]?.is_filter){

                                  newNodeData?.push({...(defaultNodeData?.[i]) , is_filter : false});
                                  filterCourses[defaultNodeData?.[i]?.name] = false;
                                }
                                else{

                                  newNodeData?.push({...(defaultNodeData?.[i]) , is_filter : true});
                                  newFilterData?.push({...(defaultNodeData?.[i]) , is_filter : true});
                                  filterCourses[defaultNodeData?.[i]?.name] = true;
                                }
                            }
                            else{
                              if(defaultNodeData?.[i]?.is_filter){
                                newFilterData?.push(defaultNodeData?.[i]);
                              }
                              newNodeData?.push(defaultNodeData?.[i]);
                            }
                        }
                        }

                        setGraphData((prev)=> ({...prev , nodes : newFilterData , links: []}))
                        setDefaultNodeData(newNodeData);

                          
                      }}>
                      <FontAwesomeIcon icon={faCheck} className={` ${filterCourses[course?.["course-name"]] ? 'bg-green-400' : 'bg-white'} `}/>
                    </div>
                    <img
                      src={course?.course_icon?.url}
                      alt="course icon"
                      className="ml-1 mr-1 h-[20px] w-[20px]"
                    />
                    <div className="ml-1 text-[16px]">
                      {course?.["course-name"]}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {
        focusModeDrawer && !settingsOpen && (
          <div className={`sticky bottom-0 pb-2 flex ${(progressOfNode?.completed_nodes === progressOfNode?.total_nodes) && progressOfNode?.total_nodes!==0 ? 'h-[555px]' :'h-[370px]'} show-animation  z-[99999] w-full flex-col rounded-t-2xl bg-[#1A628A] py-4 px-3 text-white`}>
            <div className="text-center text-[24px] font-semibold mb-4">{selectedNodeDetails?.['name']}</div>
            <div className="flex w-full flex-col justify-center items-center">
              <div className="flex w-full justify-between mb-1 items-center">
                <div className="text-[12px]">Progress</div>
                <div className="text-[12px]">{progressOfNode?.completed_nodes}/{progressOfNode?.total_nodes}</div>
              </div>
              <Progressbar progressColor={"#54D15A"}
                progress={(progressOfNode?.completed_nodes/progressOfNode?.total_nodes) * 100}
              
                />
            </div>
            <div className="w-full items-center flex justify-between bg-[#02466B] mt-4 p-4 rounded-2xl">
                    <div className="flex w-[65%] items-center justify-start">
                      <img
                        urlEndpoint="https://assets.learntube.ai/files/"
                        src={
                          "https://assets.learntube.ai/files/KnowledgeGraph/Group%208991.svg?updatedAt=1692952575272"
                        }
                        transformation={[
                          {
                            height: "160",
                            width: "160",
                          },
                        ]}
                        className="mr-1"
                      />
                      <div className="text-[16px] ml-1">Add To Focus Mode</div>
                    </div>
                    <Switch
                      checked={focusedNodesMap[selectedNode?.id] === true}
                      onChange={() => {
                        if(focusedNodesMap[selectedNode?.id] === true){
                          focusedNodesMap[selectedNode?.id] = false
                          let updatedNodes = [];
                          for(let i=0;i<focusedNodes?.selected_nodes?.length;i++){
                            if(parseInt(focusedNodes?.selected_nodes?.[i]?.node_id) !== selectedNode?.id)
                            updatedNodes.push(focusedNodes?.selected_nodes?.[i]);
                          }
                          console.log('ruuning1' , updatedNodes);
                          dispatch(changeFocusNodes(focusedNodes?.is_active, updatedNodes , searchParams.get("auth_token") , (successObj)=>{setFocusedNodes((prev)=>({...prev , selected_nodes: successObj?.data?.selected_nodes}));} , (errorObj)=>{}))
                         
                        }
                        else{
                          focusedNodesMap[selectedNode?.id] = true;
                          let updatedNodes = focusedNodes?.selected_nodes;
                          updatedNodes?.push({node_id : selectedNode?.id , node_name : selectedNodeDetails?.name });
                          console.log('ruuning2' , updatedNodes);
                          dispatch(changeFocusNodes(focusedNodes?.is_active, updatedNodes ,searchParams.get("auth_token"), (successObj)=>{setFocusedNodes((prev)=>({...prev , selected_nodes: successObj?.data?.selected_nodes}));} , (errorObj)=>{}))
                          
                        }

                      }}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full ${focusedNodesMap[selectedNode?.id] === true? 'bg-[#2BBD13]' : 'bg-[#1C638B]'}`}
                    >
                      <span
                        className={`${
                          focusedNodesMap[selectedNode?.id] === true ? "translate-x-6 bg-white" : "translate-x-1 bg-[#8BC1D3]"
                        } inline-block h-4 w-4 transform rounded-full transition`}
                      />
                    </Switch>
                  </div>
            
            {(progressOfNode?.completed_nodes === progressOfNode?.total_nodes) && progressOfNode?.total_nodes!==0 ? 
            <div className="flex flex-col mt-4 items-center">
              {nodeCertificate?.length === 0 ? <FidgetSpinner/> :<img src={nodeCertificate} alt="node certificate" className="rounded-lg" height={'247px'} />}
              <div className="w-[100%] flex justify-between items-center mt-4">
                <button className="border-2 border-[#83D3FF] rounded-2xl text-white font-semibold text-[16px] mr-1 w-[48%] p-1" onClick={(e)=> linkedInAuth(e)}>Share</button>
                <button className="border-2 border-[#83D3FF] rounded-2xl bg-[#83D3FF] font-semibold text-[16px] ml-1 text-[#1A628A] w-[48%] p-1" onClick={(e)=> downloadCertificate(nodeCertificate)}>Download</button>
              </div>
            </div>: <div className="mt-4">
              <div>Skill Actions</div>
              <button className="w-full rounded-2xl p-4 bg-[#2BBD13] flex justify-center items-center" onClick={(e)=>{
                let  updated_name = selectedNodeDetails?.name?.replace("#" , "-sharp")
                updated_name = updated_name?.replace("+" , '-plus')
                updated_name = updated_name?.replace("&" , '-and');
                dispatch(fetchUnqiueUserUUID(userInfo?.name, userInfo?.email, userInfo?.['phone-number'],selectedNodeDetails?.name || selectedNodeDetails?.node_name, (successObj)=>{
                  window.open(`https://personalise.learntube.ai/onboarding/loader-1?uuid=${successObj?.uuid}`,'_blank')
                }, (errObj)=>{}))}}>
                <img
                    urlEndpoint="https://assets.learntube.ai/files/"
                    src={
                      "https://assets.learntube.ai/files/KnowledgeGraph/Group%208993.svg?updatedAt=1692968259870"
                    }
                    transformation={[
                      {
                        height: "160",
                        width: "160",
                      },
                    ]}
                    className="mr-1"
                    />
                <span className="ml-1 text-[16px] font-medium">Get Personalised Course</span>
              </button>
              <button className="w-full rounded-2xl mt-2 p-4 bg-[#1A628A] border-2 border-[#83D3FF] text-[#83D3FF] flex justify-center items-center" onClick={(e)=> window.open('https://certified.learntube.ai/' , '_blank')}>
                <img
                    urlEndpoint="https://assets.learntube.ai/files/"
                    src={
                      "https://assets.learntube.ai/files/Content_player/certificate_image.png?updatedAt=1672151241471"
                    }
                    transformation={[
                      {
                        height: "160",
                        width: "160",
                      },
                    ]}
                    className="mr-1 w-[24px] h-[24px]"
                    />
                <span className="ml-1 text-[16px] font-medium">Get Certified Now!</span>
              </button>
            </div>}
            </div>
        )
      }
    </div>
  );
};

export default KnowlegeGraph;
