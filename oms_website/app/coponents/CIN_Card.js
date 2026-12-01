'use client';
import { useState, useEffect } from 'react';
import DiscordAPI_call from '../utils/discord';

export default function Card(props) {
  const icon_path = props.icon_path;

  const [head, setHead] = useState('<fetching data>');
  const [text, setText] = useState('<fetching text>'); 

  useEffect(() => {
  async function loadHeadData() {
    try {
      switch (props.head) {
        case 'members': {
          const data = await DiscordAPI_call();

          const memberCount = data.profile.member_count;
          const roundedCount = Math.floor(memberCount / 10) * 10;

          setHead('+' + roundedCount.toLocaleString('de-DE') + ' members');
          setText('[todo API members] ' + ' new members in the last month'); 
          break;
        }

        case 'countries': {
          setHead('+'+'[todo API countries] countries');
          setText('from all continents')
          break;
        }

        case 'events': {
          setHead('+' + '[todo API events] events');
          setText('+' + '[todo API events] from last month')
          break;
        }

        case 'activity': {
          setHead(new Date().getFullYear() - 2020 + ' years'/** hardcoded for faster pogress */);
          setText('of activity')
          break;
        }

        default:
          break;
      }
    } catch (error) {
      console.error('Error loading data:', error);
      setHead('+');
      setText('')
    }
  }

  loadHeadData();
}, [props.head]);

  return (
    <div className="h-[200px] bg-white rounded-xl p-6 border-solid border-2 border-zinc-200 shadow-[0px_1px_12px_3px_rgba(53,_39,_101,_0.1)]">
      <img
        className="pb-1"
        src={icon_path}
        alt="fireSpot"
        height="20px"
        width="20px"
      />

      <h2 className="text-purple text-2xl font-semibold">
        {head}
      </h2>

      <p className="text-lg text-zinc-500">{text}</p>
    </div>
  );
}