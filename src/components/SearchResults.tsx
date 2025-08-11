import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, BookOpen, MapPin, Quote, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export interface SearchResult {
  id: string;
  title: string;
  type: 'verse' | 'source' | 'webpage' | 'internal';
  content: string;
  reference: string;
  sources: string[];
  crossRefs?: string[];
  url?: string;
  internalPath?: string;
  wordStudy?: {
    strongsNumber: string;
    originalWord: string;
    transliteration: string;
    definition: string;
  };
}

interface SearchResultsProps {
  results: SearchResult[];
  searchQuery: string;
  isLoading: boolean;
}

export const SearchResults: React.FC<SearchResultsProps> = ({ 
  results, 
  searchQuery,
  isLoading 
}) => {
  const navigate = useNavigate();

  const handleResultClick = (result: SearchResult) => {
    if (result.internalPath) {
      navigate(result.internalPath);
    } else if (result.url) {
      window.open(result.url, '_blank');
    }
  };

  const getResultIcon = (type: string) => {
    switch (type) {
      case 'verse': return <Quote className="h-4 w-4" />;
      case 'source': return <BookOpen className="h-4 w-4" />;
      case 'webpage': return <ExternalLink className="h-4 w-4" />;
      case 'internal': return <MapPin className="h-4 w-4" />;
      default: return <BookOpen className="h-4 w-4" />;
    }
  };

  const getResultBadgeColor = (type: string) => {
    switch (type) {
      case 'verse': return "bg-primary/10 text-primary";
      case 'source': return "bg-sacred/10 text-sacred";
      case 'webpage': return "bg-blue-100 text-blue-700";
      case 'internal': return "bg-green-100 text-green-700";
      default: return "bg-muted";
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <h3 className="text-2xl font-bold font-serif">Searching "{searchQuery}"...</h3>
        {[1, 2, 3].map((i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader>
              <div className="h-4 bg-muted rounded w-3/4"></div>
              <div className="h-3 bg-muted rounded w-1/2"></div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="h-3 bg-muted rounded"></div>
                <div className="h-3 bg-muted rounded w-5/6"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="text-center py-12">
        <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-xl font-semibold mb-2">No results found</h3>
        <p className="text-muted-foreground">
          Try searching for biblical names, places, or themes like "Nephilim" or "Sons of God"
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold font-serif">
          Results for "{searchQuery}" ({results.length})
        </h3>
      </div>

      <div className="grid gap-4">
        {results.map((result) => (
          <Card 
            key={result.id} 
            className="border-primary/20 hover:shadow-lg transition-all cursor-pointer group"
            onClick={() => handleResultClick(result)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  {getResultIcon(result.type)}
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {result.title}
                  </CardTitle>
                  {(result.url || result.internalPath) && (
                    <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  )}
                </div>
                <Badge className={getResultBadgeColor(result.type)}>
                  {result.type}
                </Badge>
              </div>
              <CardDescription className="font-medium text-primary">
                {result.reference}
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <p className="text-foreground leading-relaxed">
                {result.content}
              </p>

              {result.wordStudy && (
                <div className="bg-sacred/5 p-3 rounded-lg">
                  <h4 className="font-semibold text-sm mb-2">Word Study</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div><span className="font-medium">Strong's:</span> {result.wordStudy.strongsNumber}</div>
                    <div><span className="font-medium">Original:</span> {result.wordStudy.originalWord}</div>
                    <div className="col-span-2">
                      <span className="font-medium">Definition:</span> {result.wordStudy.definition}
                    </div>
                  </div>
                </div>
              )}

              {result.sources.length > 0 && (
                <div>
                  <h4 className="font-semibold text-sm mb-2">Sources:</h4>
                  <div className="flex flex-wrap gap-1">
                    {result.sources.map((source, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {source}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {result.crossRefs && result.crossRefs.length > 0 && (
                <div>
                  <h4 className="font-semibold text-sm mb-2">Cross References:</h4>
                  <div className="flex flex-wrap gap-1">
                    {result.crossRefs.map((ref, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {ref}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {(result.url || result.internalPath) && (
                <Button variant="outline" size="sm" className="w-full">
                  {result.type === 'internal' ? 'Read More on This Site' : 'Open External Source'}
                  <ExternalLink className="h-3 w-3 ml-2" />
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};