function StatsCard(props){
    return (
        <div className="stats-card">
            <h3>{props.title}</h3>
            <h2>{props.value}</h2>
        </div>
    );

}
    

export default StatsCard;